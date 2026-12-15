'use strict';
// Prueba de rendimiento: mide cuánto tarda Al Grano en responder con varios usuarios a la vez.
// Uso: npm run carga -- [url] [usuarios] [peticiones por usuario]
//   npm run carga                                   (local, 10 usuarios × 20)
//   npm run carga -- https://stockvoz.onrender.com 5 10
// Cada usuario virtual abre su propia tienda de prueba y repite lo que hace un tendero:
// abrir la app, ver el panel, el inventario y los reportes. Necesita STOCKVOZ_PRUEBA=1.
// Ojo: en el servidor publicado, cada usuario virtual crea una tienda de prueba (tope 40 por hora).

const URL_BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const USUARIOS = Number(process.argv[3]) || 10;
const VUELTAS = Number(process.argv[4]) || 20;
const RECORRIDO = ['/', '/app.js', '/app.css', '/api/panel', '/api/productos', '/api/reportes?dias=7'];

function percentil(lista, p) {
  const orden = lista.slice().sort(function (a, b) { return a - b; });
  return orden[Math.min(orden.length - 1, Math.floor(orden.length * p))];
}

async function usuario(medidas) {
  const r = await fetch(URL_BASE + '/api/prueba', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  if (r.status !== 201) { throw new Error('No se pudo crear la tienda de prueba (' + r.status + '): ' + (await r.text())); }
  const cookie = r.headers.get('set-cookie').split(';')[0];
  for (let i = 0; i < VUELTAS; i++) {
    for (const ruta of RECORRIDO) {
      const t0 = performance.now();
      const res = await fetch(URL_BASE + ruta, { headers: { cookie: cookie, 'Accept-Encoding': 'gzip' } });
      const cuerpo = await res.arrayBuffer();
      const ms = performance.now() - t0;
      if (!medidas[ruta]) { medidas[ruta] = { tiempos: [], errores: 0, bytes: 0 }; }
      medidas[ruta].tiempos.push(ms);
      medidas[ruta].bytes = Number(res.headers.get('content-length')) || cuerpo.byteLength;
      if (!res.ok) { medidas[ruta].errores++; }
    }
  }
}

(async function () {
  console.log('Prueba de carga contra ' + URL_BASE + ': ' + USUARIOS + ' usuarios a la vez × ' + VUELTAS + ' recorridos de ' + RECORRIDO.length + ' pantallas.\n');
  const medidas = {};
  const inicio = performance.now();
  await Promise.all(Array.from({ length: USUARIOS }, function () { return usuario(medidas); }));
  const segundos = (performance.now() - inicio) / 1000;
  let total = 0;
  let errores = 0;
  const filas = Object.keys(medidas).map(function (ruta) {
    const m = medidas[ruta];
    total += m.tiempos.length;
    errores += m.errores;
    return { ruta: ruta, peticiones: m.tiempos.length, 'p50 ms': Math.round(percentil(m.tiempos, 0.5)), 'p95 ms': Math.round(percentil(m.tiempos, 0.95)), 'máx ms': Math.round(Math.max.apply(null, m.tiempos)), errores: m.errores };
  });
  console.table(filas);
  console.log('\nTotal: ' + total + ' peticiones en ' + segundos.toFixed(1) + ' s → ' + Math.round(total / segundos) + ' peticiones por segundo; errores: ' + errores + '.');
  process.exitCode = errores ? 1 : 0;
})().catch(function (e) { console.error(e.message); process.exitCode = 1; });
