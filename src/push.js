'use strict';
// Notificaciones push (Web Push) hechas con node:crypto, sin librerías:
// - RFC 8291: el mensaje viaja cifrado; el servicio push (Google, Mozilla, Apple) no lo puede leer.
// - RFC 8292 (VAPID): cada envío va firmado con la clave del servidor, así el servicio sabe que
//   viene de quien creó la suscripción.
const crypto = require('node:crypto');
const { uno, todos } = require('./db');
const { ErrorApi } = require('./errores');

// El servidor le hace POST a la dirección que manda el navegador. Para que nadie la use para
// llamar a direcciones internas (SSRF), solo se aceptan los servicios push de los navegadores.
const SERVICIOS_PUSH = ['.googleapis.com', '.mozilla.com', '.push.apple.com', '.notify.windows.com'];
const CONTACTO = 'https://github.com/CamiloTr10/stockvoz';

function b64(buf) { return Buffer.from(buf).toString('base64url'); }

function validarSuscripcion(s) {
  const d = s || {};
  let url;
  try { url = new URL(d.endpoint); } catch (e) { throw new ErrorApi(400, 'La suscripción no es válida.'); }
  if (url.protocol !== 'https:' || String(d.endpoint).length > 1000 ||
      !SERVICIOS_PUSH.some(function (h) { return ('.' + url.hostname).endsWith(h); })) {
    throw new ErrorApi(400, 'Ese servicio de notificaciones no está permitido.');
  }
  const claves = d.keys || {};
  const p256dh = Buffer.from(String(claves.p256dh || ''), 'base64url');
  const auth = Buffer.from(String(claves.auth || ''), 'base64url');
  if (p256dh.length !== 65 || p256dh[0] !== 4 || auth.length !== 16) { throw new ErrorApi(400, 'La suscripción no es válida.'); }
  return { endpoint: url.href, p256dh: b64(p256dh), auth: b64(auth) };
}

// Cifrado aes128gcm de RFC 8291, en un solo registro.
function cifrar(texto, p256dhB64, authB64) {
  const uaPublica = Buffer.from(p256dhB64, 'base64url');
  const secreto = Buffer.from(authB64, 'base64url');
  const efimera = crypto.createECDH('prime256v1');
  const asPublica = efimera.generateKeys();
  const compartido = efimera.computeSecret(uaPublica);
  const ikm = Buffer.from(crypto.hkdfSync('sha256', compartido, secreto,
    Buffer.concat([Buffer.from('WebPush: info\0'), uaPublica, asPublica]), 32));
  const sal = crypto.randomBytes(16);
  const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, sal, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, sal, Buffer.from('Content-Encoding: nonce\0'), 12));
  const c = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const cifrado = Buffer.concat([c.update(Buffer.concat([Buffer.from(texto, 'utf8'), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const tamRegistro = Buffer.alloc(4);
  tamRegistro.writeUInt32BE(4096);
  return Buffer.concat([sal, tamRegistro, Buffer.from([asPublica.length]), asPublica, cifrado]);
}

function jwtVapid(endpoint, privada, ahoraMs) {
  const cabecera = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const datos = b64(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(ahoraMs / 1000) + 12 * 3600, sub: CONTACTO }));
  const firma = crypto.sign('sha256', Buffer.from(cabecera + '.' + datos), { key: privada, dsaEncoding: 'ieee-p1363' });
  return cabecera + '.' + datos + '.' + b64(firma);
}

function crearPush(db, opciones) {
  const enviarHttp = (opciones && opciones.fetch) || fetch;
  let claves = null;

  // Las claves VAPID se generan una vez y se guardan en la base: si cambiaran en cada arranque,
  // todas las suscripciones existentes dejarían de funcionar.
  async function obtenerClaves() {
    if (claves) { return claves; }
    let fila = await uno(db, "SELECT valor FROM ajustes WHERE clave = 'vapid'");
    if (!fila) {
      const par = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
      await db.query("INSERT INTO ajustes (clave, valor) VALUES ('vapid', $1) ON CONFLICT (clave) DO NOTHING",
        [JSON.stringify(par.privateKey.export({ format: 'jwk' }))]);
      fila = await uno(db, "SELECT valor FROM ajustes WHERE clave = 'vapid'");
    }
    const jwk = JSON.parse(fila.valor);
    claves = {
      privada: crypto.createPrivateKey({ key: jwk, format: 'jwk' }),
      publica: b64(Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, 'base64url'), Buffer.from(jwk.y, 'base64url')]))
    };
    return claves;
  }

  async function enviarA(suscripciones, mensaje) {
    if (!suscripciones.length) { return 0; }
    const k = await obtenerClaves();
    const texto = JSON.stringify(mensaje);
    let enviadas = 0;
    await Promise.all(suscripciones.map(async function (s) {
      try {
        const r = await enviarHttp(s.endpoint, {
          method: 'POST',
          headers: {
            TTL: '86400', Urgency: 'high', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream',
            Authorization: 'vapid t=' + jwtVapid(s.endpoint, k.privada, Date.now()) + ', k=' + k.publica
          },
          body: cifrar(texto, s.p256dh, s.auth)
        });
        // 404 y 410: el usuario quitó el permiso o desinstaló; la suscripción ya no sirve.
        if (r.status === 404 || r.status === 410) { await db.query('DELETE FROM suscripciones_push WHERE id = $1', [s.id]); }
        else if (r.ok) { enviadas++; }
        else { console.error('Push rechazado (' + r.status + ') por ' + new URL(s.endpoint).hostname); }
      } catch (e) { console.error('No se pudo enviar una notificación: ' + e.message); }
    }));
    return enviadas;
  }

  return {
    clavePublica: async function () { return (await obtenerClaves()).publica; },

    suscribir: async function (negocioId, usuarioId, datos) {
      const s = validarSuscripcion(datos);
      // El mismo navegador puede volver a suscribirse (otro usuario, otro negocio): se actualiza.
      await db.query('INSERT INTO suscripciones_push (usuario_id, negocio_id, endpoint, p256dh, auth) VALUES ($1, $2, $3, $4, $5) ' +
        'ON CONFLICT (endpoint) DO UPDATE SET usuario_id = $1, negocio_id = $2, p256dh = $4, auth = $5',
        [usuarioId, negocioId, s.endpoint, s.p256dh, s.auth]);
      return { ok: true };
    },

    quitar: async function (usuarioId, endpoint) {
      await db.query('DELETE FROM suscripciones_push WHERE usuario_id = $1 AND endpoint = $2', [usuarioId, String(endpoint || '')]);
      return { ok: true };
    },

    alUsuario: async function (usuarioId, mensaje) {
      return enviarA(await todos(db, 'SELECT * FROM suscripciones_push WHERE usuario_id = $1', [usuarioId]), mensaje);
    },

    alNegocio: async function (negocioId, mensaje) {
      return enviarA(await todos(db, 'SELECT * FROM suscripciones_push WHERE negocio_id = $1', [negocioId]), mensaje);
    }
  };
}

module.exports = { crearPush, cifrar, jwtVapid, validarSuscripcion };
