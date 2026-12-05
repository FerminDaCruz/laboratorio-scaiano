-- Clave para las páginas reservadas (Inicio, con la facturación del mes, y Liquidaciones).
--
-- La clave no viaja en el JavaScript: se guarda solo su hash (bcrypt, pgcrypto) y el
-- navegador la manda a verificar_clave_reservada, que contesta sí o no.
--
-- Es una cortina, no RLS: oculta las pantallas a quien use la computadora del
-- laboratorio, pero un usuario habilitado sigue pudiendo leer esos datos por la API.
--
-- La clave se fija desde el SQL Editor del panel (supabase/snippets/clave-reservada.sql).
-- Mientras no se fije, ninguna clave abre esas páginas.

create extension if not exists pgcrypto with schema extensions;

-- Una sola fila.
create table public.clave_reservada (
  id             boolean primary key default true check (id),
  hash           text not null,
  actualizada_en timestamptz not null default now()
);

comment on table public.clave_reservada is
  'Hash bcrypt de la clave que abre Inicio y Liquidaciones. Una sola fila. Se fija con fijar_clave_reservada desde el panel.';

-- RLS activa y sin políticas: nadie la lee ni la escribe por la API.
alter table public.clave_reservada enable row level security;
revoke all on public.clave_reservada from anon, authenticated;

-- --------------------------------------------------------------- verificar
create or replace function public.verificar_clave_reservada(p_clave text)
returns boolean
language plpgsql
stable
security definer
set search_path = public, extensions
as $fn$
declare
  v_hash text;
begin
  if not public.es_staff() then
    raise exception 'Usuario no habilitado';
  end if;

  select hash into v_hash from public.clave_reservada where id;
  if v_hash is null or p_clave is null then
    return false;
  end if;

  return extensions.crypt(p_clave, v_hash) = v_hash;
end;
$fn$;

revoke execute on function public.verificar_clave_reservada(text) from public, anon;
grant execute on function public.verificar_clave_reservada(text) to authenticated;

-- ------------------------------------------------------------------- fijar
-- Solo desde el panel (rol postgres): no se puede llamar desde la app.
create or replace function public.fijar_clave_reservada(p_clave text)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $fn$
begin
  if p_clave is null or length(p_clave) < 4 then
    raise exception 'La clave tiene que tener al menos 4 caracteres';
  end if;

  insert into public.clave_reservada (id, hash, actualizada_en)
  values (true, extensions.crypt(p_clave, extensions.gen_salt('bf')), now())
  on conflict (id) do update
    set hash = excluded.hash, actualizada_en = excluded.actualizada_en;
end;
$fn$;

revoke execute on function public.fijar_clave_reservada(text) from public, anon, authenticated;
