-- Fija (o cambia) la clave que abre Inicio y Liquidaciones.
-- Se pega en el SQL Editor del panel de Supabase, cambiando la clave de ejemplo.
-- No es una migración: es un ayudante para el panel.
-- Requiere la migración 20261205090000_clave_reservada.sql aplicada.

select public.fijar_clave_reservada('CAMBIAR-ESTA-CLAVE');

-- Para ver cuándo se cambió por última vez (el hash no dice cuál es la clave):
-- select actualizada_en from public.clave_reservada;
