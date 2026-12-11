'use strict';
// Lectura de inventarios pegados desde Excel o subidos como CSV (public/tabla.js).
const test = require('node:test');
const assert = require('node:assert');
const { leer, numero, decodificar } = require('../public/tabla.js');

test('pegado desde Excel: tabuladores y encabezados en español con tildes', function () {
  const r = leer('Producto\tPrecio de venta\tExistencias\tMínimo\nArroz 500 g\t$ 2.900\t40\t10\nCafé 500 g\t14.000\t15\t5\n');
  assert.strictEqual(r.encabezado, true);
  assert.deepStrictEqual(r.filas, [
    { nombre: 'Arroz 500 g', precio: 2900, stock: 40, stockMinimo: 10 },
    { nombre: 'Café 500 g', precio: 14000, stock: 15, stockMinimo: 5 }
  ]);
});

test('CSV de Excel en Colombia: punto y coma, comillas y columnas en otro orden', function () {
  const r = leer('﻿cantidad;nombre;precio\r\n12;"Gaseosa 1,5 L";6500\r\n3;"Dice ""hola""";100\r\n');
  assert.deepStrictEqual(r.filas.map(function (f) { return [f.nombre, f.precio, f.stock]; }),
    [['Gaseosa 1,5 L', 6500, 12], ['Dice "hola"', 100, 3]]);
});

test('exportado de PostgreSQL con comas y nombres de columna en inglés', function () {
  const r = leer('name,price,quantity,stock_minimo\nPanela,3500,12,4\n');
  assert.deepStrictEqual(r.filas, [{ nombre: 'Panela', precio: 3500, stock: 12, stockMinimo: 4 }]);
});

test('sin encabezado se asume el orden de la plantilla y se saltan filas vacías', function () {
  const r = leer('Leche 1 L;4500;30;10\n;;;\nPan tajado;5800;8\n');
  assert.strictEqual(r.encabezado, false);
  assert.deepStrictEqual(r.filas.map(function (f) { return f.nombre; }), ['Leche 1 L', 'Pan tajado']);
  assert.strictEqual(r.filas[1].stockMinimo, '');
});

test('números con formato: miles, decimales y unidades pegadas', function () {
  assert.strictEqual(numero('$ 1.250.000'), 1250000);
  assert.strictEqual(numero('2.900,50'), 2900);
  assert.strictEqual(numero('40 und'), 40);
  assert.strictEqual(numero(''), '');
  assert.strictEqual(numero('mil'), 'mil', 'lo que no es número llega tal cual y el servidor lo rechaza con su mensaje');
});

test('un CSV guardado por Excel en Windows-1252 conserva las tildes', function () {
  const bytes = Buffer.from([0x43, 0x61, 0x66, 0xe9]);   // "Café" en Windows-1252
  assert.strictEqual(decodificar(bytes), 'Café');
  assert.strictEqual(decodificar(Buffer.from('Café', 'utf8')), 'Café');
});
