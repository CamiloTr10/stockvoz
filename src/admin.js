'use strict';
// Panel de administración: métricas de uso de toda la plataforma, para quien la administra.
// Solo entran los correos de STOCKVOZ_ADMINS. Los dueños de cada tienda no ven datos de otras.
const { uno, todos } = require('./db');

// Las tiendas de "Probar sin registrarse" se cuentan aparte: inflarían las métricas de
// negocios reales con datos de ejemplo.
const ES_PRUEBA = "EXISTS (SELECT 1 FROM membresias m JOIN usuarios u ON u.id = m.usuario_id WHERE m.negocio_id = n.id AND u.correo LIKE '%@stockvoz.prueba')";

function porcentaje(parte, total) { return total ? Math.round(parte * 1000 / total) / 10 : 0; }

function esAdmin(correo, admins) {
  return Boolean(correo) && admins.indexOf(String(correo).toLowerCase()) !== -1;
}

async function metricas(db, ahora) {
  const desde = new Date(ahora.getTime() - 7 * 86400000);
  const g = await uno(db,
    'SELECT ' +
    '(SELECT count(*) FROM negocios n WHERE NOT ' + ES_PRUEBA + ')::int AS negocios, ' +
    "(SELECT count(*) FROM usuarios WHERE correo NOT LIKE '%@stockvoz.prueba')::int AS usuarios, " +
    '(SELECT count(*) FROM negocios n WHERE ' + ES_PRUEBA + ')::int AS pruebas, ' +
    '(SELECT count(*) FROM negocios n WHERE ' + ES_PRUEBA + ' AND n.creado_en >= $1)::int AS pruebas_semana, ' +
    '(SELECT count(*) FROM negocios n WHERE NOT ' + ES_PRUEBA + ' AND n.creado_en >= $1)::int AS negocios_semana, ' +
    '(SELECT count(*) FROM suscripciones_push)::int AS suscripciones_push',
    [desde]);

  // Movimientos de la última semana hechos por personas: sin stock inicial, importaciones ni datos de ejemplo.
  const filas = await todos(db,
    'SELECT mv.origen, (mv.anulado_en IS NOT NULL) AS anulado, mv.negocio_id, mv.fecha_local, (' + ES_PRUEBA + ') AS prueba ' +
    "FROM movimientos mv JOIN negocios n ON n.id = mv.negocio_id WHERE mv.origen <> 'inicial' AND NOT mv.de_ejemplo AND mv.creado_en >= $1", [desde]);

  const conteo = function (lista) {
    const r = { total: lista.length, voz: 0, texto: 0, manual: 0, anulados: 0 };
    lista.forEach(function (f) { r[f.origen]++; if (f.anulado) { r.anulados++; } });
    return r;
  };
  const reales = filas.filter(function (f) { return !f.prueba; });
  const todosMov = conteo(filas);

  // Negocios activos y recurrentes (registraron en 2 días distintos o más) en la semana.
  const dias = new Map();
  reales.forEach(function (f) {
    if (!dias.has(f.negocio_id)) { dias.set(f.negocio_id, new Set()); }
    dias.get(f.negocio_id).add(String(f.fecha_local));
  });
  const activos = dias.size;
  const recurrentes = [...dias.values()].filter(function (d) { return d.size >= 2; }).length;

  return {
    generado: ahora.toISOString(),
    totales: { negocios: g.negocios, usuarios: g.usuarios, tiendasPrueba: g.pruebas, suscripcionesPush: g.suscripciones_push },
    semana: {
      negociosNuevos: g.negocios_semana,
      tiendasPrueba: g.pruebas_semana,
      negociosActivos: activos,
      negociosRecurrentes: recurrentes,
      movimientos: todosMov.total,
      movimientosNegociosReales: reales.length
    },
    // Las tres métricas de éxito del proyecto (docs/cumplimiento-proyecto-final.md, punto 23).
    exito: {
      usoDeVoz: porcentaje(todosMov.voz, todosMov.total),
      retencion: porcentaje(recurrentes, activos),
      tasaAnulacion: porcentaje(todosMov.anulados, todosMov.total)
    },
    origen: { voz: todosMov.voz, texto: todosMov.texto, manual: todosMov.manual }
  };
}

module.exports = { metricas, esAdmin };
