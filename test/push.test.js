'use strict';
// Notificaciones push: cifrado RFC 8291, firma VAPID RFC 8292 y protección contra SSRF.
const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const { cifrar, jwtVapid, validarSuscripcion } = require('../src/push');

// Lo que hace el navegador al recibir el mensaje: descifrar con su clave privada.
function descifrarComoNavegador(cuerpo, uaEcdh, auth) {
  const sal = cuerpo.subarray(0, 16);
  const largoClave = cuerpo[20];
  const asPublica = cuerpo.subarray(21, 21 + largoClave);
  const cifrado = cuerpo.subarray(21 + largoClave);
  const compartido = uaEcdh.computeSecret(asPublica);
  const ikm = Buffer.from(crypto.hkdfSync('sha256', compartido, auth,
    Buffer.concat([Buffer.from('WebPush: info\0'), uaEcdh.getPublicKey(), asPublica]), 32));
  const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, sal, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, sal, Buffer.from('Content-Encoding: nonce\0'), 12));
  const d = crypto.createDecipheriv('aes-128-gcm', cek, nonce);
  d.setAuthTag(cifrado.subarray(cifrado.length - 16));
  const claro = Buffer.concat([d.update(cifrado.subarray(0, cifrado.length - 16)), d.final()]);
  assert.strictEqual(claro[claro.length - 1], 2, 'el último registro termina en el delimitador 0x02');
  return claro.subarray(0, claro.length - 1).toString('utf8');
}

test('el mensaje cifrado solo lo abre el navegador suscrito', function () {
  const ua = crypto.createECDH('prime256v1');
  ua.generateKeys();
  const auth = crypto.randomBytes(16);
  const mensaje = JSON.stringify({ titulo: 'Stock bajo: Pan tajado', cuerpo: 'Quedan 4 (mínimo 8). Toca para reponer.' });
  const cuerpo = cifrar(mensaje, ua.getPublicKey().toString('base64url'), auth.toString('base64url'));
  assert.strictEqual(cuerpo.readUInt32BE(16), 4096, 'tamaño de registro');
  assert.strictEqual(descifrarComoNavegador(cuerpo, ua, auth), mensaje);
  assert.ok(!cuerpo.includes(Buffer.from('Pan tajado')), 'el texto no puede viajar en claro');
  // Otro navegador con otras claves no lo puede abrir.
  const otro = crypto.createECDH('prime256v1');
  otro.generateKeys();
  assert.throws(function () { descifrarComoNavegador(cuerpo, otro, auth); });
});

test('la firma VAPID la verifica la clave pública del servidor', function () {
  const par = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const jwt = jwtVapid('https://fcm.googleapis.com/fcm/send/abc', par.privateKey, Date.UTC(2026, 11, 15));
  const [cabecera, datos, firma] = jwt.split('.');
  assert.deepStrictEqual(JSON.parse(Buffer.from(cabecera, 'base64url')), { typ: 'JWT', alg: 'ES256' });
  const claims = JSON.parse(Buffer.from(datos, 'base64url'));
  assert.strictEqual(claims.aud, 'https://fcm.googleapis.com');
  assert.ok(claims.exp - Date.UTC(2026, 11, 15) / 1000 <= 24 * 3600, 'la firma no puede valer más de 24 horas');
  assert.match(claims.sub, /^(mailto:|https:)/);
  assert.ok(crypto.verify('sha256', Buffer.from(cabecera + '.' + datos), { key: par.publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(firma, 'base64url')));
});

test('solo se aceptan suscripciones de servicios push reales (sin SSRF)', function () {
  const ua = crypto.createECDH('prime256v1');
  const keys = { p256dh: ua.generateKeys().toString('base64url'), auth: crypto.randomBytes(16).toString('base64url') };
  for (const bueno of ['https://fcm.googleapis.com/fcm/send/x', 'https://updates.push.services.mozilla.com/wpush/v2/x', 'https://web.push.apple.com/x', 'https://wns2-par02p.notify.windows.com/w/?token=x']) {
    assert.strictEqual(validarSuscripcion({ endpoint: bueno, keys: keys }).endpoint, bueno);
  }
  for (const malo of ['http://fcm.googleapis.com/x', 'https://169.254.169.254/latest/meta-data', 'https://localhost:3000/api/x',
    'https://googleapis.com.atacante.com/x', 'https://atacantegoogleapis.com/x', 'no es url']) {
    assert.throws(function () { validarSuscripcion({ endpoint: malo, keys: keys }); }, /no está permitido|no es válida/, malo);
  }
  assert.throws(function () { validarSuscripcion({ endpoint: 'https://fcm.googleapis.com/x', keys: { p256dh: 'corta', auth: keys.auth } }); }, /no es válida/);
});
