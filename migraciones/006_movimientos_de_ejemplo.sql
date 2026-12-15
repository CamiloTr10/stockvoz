-- Marca los movimientos que inventa la app (cuentas demo, "Probar sin registrarse" y "Usar datos
-- de ejemplo") para que no se cuenten en las métricas de éxito del panel de Administración.
ALTER TABLE movimientos ADD COLUMN IF NOT EXISTS de_ejemplo boolean NOT NULL DEFAULT false;
-- Lo que ya existe al aplicar esta migración es de ejemplo: hasta hoy (15-dic-2026) los únicos
-- movimientos en la base publicada y en la local salieron de esos datos de ejemplo.
UPDATE movimientos SET de_ejemplo = true;
