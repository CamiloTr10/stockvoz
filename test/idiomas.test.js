'use strict';
// Localización: el diccionario inglés traduce textos fijos y textos con datos.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { traducirTexto, EN } = require('../public/idiomas');

test('traduce textos fijos y conserva los espacios alrededor', function () {
  assert.strictEqual(traducirTexto('Inventario', 'en'), 'Inventory');
  assert.strictEqual(traducirTexto('  Ventas de hoy ', 'en'), '  Sales today ');
  assert.strictEqual(traducirTexto('Inventario', 'es'), 'Inventario', 'en español no cambia nada');
  assert.strictEqual(traducirTexto('Pan tajado', 'en'), 'Pan tajado', 'los datos del negocio no se traducen');
});

test('traduce textos con nombres y cifras', function () {
  assert.strictEqual(traducirTexto('Hola, Camilo', 'en'), 'Hi, Camilo');
  assert.strictEqual(traducirTexto('Importar 12 productos', 'en'), 'Import 12 products');
  assert.strictEqual(traducirTexto('4 uds · mínimo 8', 'en'), '4 units · minimum 8');
});

test('la navegación y la barra están traducidas', function () {
  const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
  const textos = [...html.matchAll(/<span>([^<]+)<\/span>/g)].map(function (m) { return m[1]; }).filter(function (x) { return x !== 'Al Grano'; });
  assert.ok(textos.length >= 5);
  for (const x of textos) { assert.ok(EN[x], 'falta traducir: ' + x); }
  for (const x of ['Salir', 'Equipo', 'Cambiar negocio', 'Saltar al contenido']) { assert.ok(EN[x], 'falta traducir: ' + x); }
});
