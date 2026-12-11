'use strict';
/* StockVoz — lectura de inventarios pegados desde Excel / Google Sheets o subidos como CSV.
   Convierte el texto en filas { nombre, precio, stock, stockMinimo } para /api/productos/importar.
   El servidor vuelve a validar todo: esto solo adivina columnas y limpia formatos. */
(function (global) {
  // Nombres con los que suele venir cada columna, ya sin tildes ni mayúsculas.
  var COLUMNAS = {
    nombre: ['nombre', 'producto', 'productos', 'descripcion', 'articulo', 'item', 'referencia', 'name', 'product'],
    precio: ['precio', 'precio venta', 'precio de venta', 'valor', 'valor unitario', 'pvp', 'price', 'venta'],
    stock: ['stock', 'cantidad', 'existencias', 'existencia', 'inventario', 'unidades', 'disponible', 'qty', 'quantity'],
    stockMinimo: ['minimo', 'stock minimo', 'stock_minimo', 'cantidad minima', 'min', 'reorden', 'punto de reorden', 'minimum']
  };

  function normalizar(t) {
    return String(t || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[_\s]+/g, ' ');
  }

  // Excel pega con tabuladores; un CSV de Excel en Colombia usa ';' y el de otros programas ','.
  function separadorDe(linea) {
    if (linea.indexOf('\t') !== -1) { return '\t'; }
    return (linea.split(';').length >= linea.split(',').length) ? ';' : ',';
  }

  // Parte el texto en celdas respetando comillas ("Gaseosa 1,5 L" no se parte en la coma).
  function celdas(texto, sep) {
    var filas = [];
    var fila = [];
    var celda = '';
    var comillas = false;
    for (var i = 0; i < texto.length; i++) {
      var c = texto[i];
      if (comillas) {
        if (c === '"' && texto[i + 1] === '"') { celda += '"'; i++; }
        else if (c === '"') { comillas = false; }
        else { celda += c; }
      } else if (c === '"' && celda === '') { comillas = true; }
      else if (c === sep) { fila.push(celda); celda = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && texto[i + 1] === '\n') { i++; }
        fila.push(celda); filas.push(fila); fila = []; celda = '';
      } else { celda += c; }
    }
    if (celda !== '' || fila.length) { fila.push(celda); filas.push(fila); }
    return filas.filter(function (f) { return f.some(function (x) { return x.trim() !== ''; }); });
  }

  // "$ 2.900" → 2900 · "2.900,50" → 2900 · "1,5" → 1 · "40 und" → 40. El inventario va en enteros.
  function numero(texto) {
    var t = String(texto || '').replace(/[^\d.,-]/g, '');
    if (t === '') { return String(texto || '').trim(); }   // "mil" llega tal cual: el servidor explica el error
    t = t.replace(/[.,]\d{1,2}$/, '');        // decimales (centavos o fracción): se descartan
    t = t.replace(/[.,]/g, '');               // separadores de miles
    return /^\d+$/.test(t) ? Number(t) : texto.trim();
  }

  // Devuelve { filas, columnas, encabezado } a partir del texto pegado o del archivo.
  function leer(texto) {
    var limpio = String(texto || '').replace(/^﻿/, '');
    var primera = limpio.split(/\r?\n/)[0] || '';
    var tabla = celdas(limpio, separadorDe(primera));
    if (!tabla.length) { return { filas: [], columnas: null, encabezado: false }; }

    var cabecera = tabla[0].map(normalizar);
    var columnas = {};
    Object.keys(COLUMNAS).forEach(function (campo) {
      for (var i = 0; i < cabecera.length; i++) {
        if (COLUMNAS[campo].indexOf(cabecera[i]) !== -1 && !Object.keys(columnas).some(function (k) { return columnas[k] === i; })) {
          columnas[campo] = i; return;
        }
      }
    });
    var encabezado = columnas.nombre !== undefined;
    // Sin encabezado reconocible se asume el orden de la plantilla: nombre, precio, stock, mínimo.
    if (!encabezado) { columnas = { nombre: 0, precio: 1, stock: 2, stockMinimo: 3 }; }
    var datos = encabezado ? tabla.slice(1) : tabla;
    var filas = datos.map(function (f) {
      var celda = function (campo) { return columnas[campo] === undefined ? '' : (f[columnas[campo]] || ''); };
      return {
        nombre: celda('nombre').trim(),
        precio: numero(celda('precio')),
        stock: numero(celda('stock')),
        stockMinimo: numero(celda('stockMinimo'))
      };
    }).filter(function (f) { return f.nombre !== ''; });
    return { filas: filas, columnas: columnas, encabezado: encabezado };
  }

  // Excel en Windows guarda los CSV en Windows-1252, no en UTF-8: sin esto, "Café" llega como "Caf�".
  function decodificar(bytes) {
    try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
    catch (e) { return new TextDecoder('windows-1252').decode(bytes); }
  }

  var api = { leer: leer, numero: numero, decodificar: decodificar };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; } else { global.StockVozTabla = api; }
})(this);
