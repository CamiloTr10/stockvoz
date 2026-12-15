-- Notificaciones push: cada navegador o celular que acepta alertas deja una suscripción.
-- Se guarda el negocio activo al suscribirse: las alertas de stock de ese negocio le llegan ahí.
CREATE TABLE IF NOT EXISTS suscripciones_push (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  usuario_id integer NOT NULL REFERENCES usuarios(id),
  negocio_id integer NOT NULL REFERENCES negocios(id),
  endpoint text NOT NULL UNIQUE,
  p256dh text NOT NULL,
  auth text NOT NULL,
  creado_en timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_suscripciones_negocio ON suscripciones_push (negocio_id);

-- Ajustes del servidor que deben sobrevivir a un reinicio, como las claves VAPID de las
-- notificaciones (si cambiaran, todas las suscripciones dejarían de servir).
CREATE TABLE IF NOT EXISTS ajustes (
  clave text PRIMARY KEY,
  valor text NOT NULL
);
