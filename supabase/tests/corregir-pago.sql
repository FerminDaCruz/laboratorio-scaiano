-- Corrección de un pago por diferencia (corregir_pago).
-- En cada paso se verifica:
--   * el saldo es el esperado
--   * deuda pendiente − crédito disponible = saldo, y no quedan deuda y crédito suelto a la vez
--   * la antigüedad suma lo mismo que la deuda pendiente
--   * el pago original no cambió (el libro mayor es append-only)
--
-- SQL plano (sin comandos de psql): se puede correr con psql en la base local o con
-- `supabase db query --linked -f`. Todo se deshace al final.

begin;

create function pg_temp.verificar(p_doctor bigint, p_saldo numeric, p_caso text)
returns void
language plpgsql
as $$
declare
  v_saldo   numeric := (select coalesce(saldo, 0) from public.v_saldos_doctor where doctor_id = p_doctor);
  v_deuda   numeric := (select coalesce(sum(pendiente), 0) from public.v_deudas_pendientes where doctor_id = p_doctor);
  v_credito numeric := (select coalesce(sum(disponible), 0) from public.v_creditos_disponibles where doctor_id = p_doctor);
  v_antig   numeric := (select coalesce(sum(dias_0_30 + dias_31_60 + dias_61_90 + dias_mas_90), 0)
                          from public.v_antiguedad_deuda where doctor_id = p_doctor);
begin
  raise notice '%: saldo %, deuda %, crédito %, antigüedad %', p_caso, v_saldo, v_deuda, v_credito, v_antig;
  if v_saldo <> p_saldo then
    raise exception 'FALLA %: el saldo es % y tenía que ser %', p_caso, v_saldo, p_saldo;
  end if;
  if v_deuda - v_credito <> v_saldo then
    raise exception 'FALLA %: deuda % − crédito % ≠ saldo %', p_caso, v_deuda, v_credito, v_saldo;
  end if;
  if v_deuda > 0 and v_credito > 0 then
    raise exception 'FALLA %: quedó deuda % y crédito suelto % a la vez', p_caso, v_deuda, v_credito;
  end if;
  if v_antig <> v_deuda then
    raise exception 'FALLA %: antigüedad % ≠ deuda pendiente %', p_caso, v_antig, v_deuda;
  end if;
end;
$$;

insert into auth.users (id, aud, role, email)
values ('00000000-0000-0000-0000-0000000000a6', 'authenticated', 'authenticated', 'prueba-corregir-pago@local');
insert into public.usuarios (id, nombre, rol)
values ('00000000-0000-0000-0000-0000000000a6', 'Prueba corregir pago', 'admin');
select set_config('request.jwt.claims',
  json_build_object('sub', '00000000-0000-0000-0000-0000000000a6', 'role', 'authenticated')::text, true);
set local role authenticated;

do $$
declare
  v_doctor  bigint := (select id from public.doctores where ficha = 100101);
  v_trabajo bigint := (select id from public.trabajos where codigo = 'CMC');
  v_inicial numeric := coalesce((select saldo from public.v_saldos_doctor where doctor_id = v_doctor), 0);
  v_orden   bigint;
  v_remito  json;
  v_total   numeric;
  v_pago    bigint;
  v_error   text;
begin
  v_orden := (public.crear_orden(v_doctor, 'Paciente corrección',
    json_build_array(json_build_object('trabajo_id', v_trabajo, 'cantidad', 1))::jsonb) ->> 'id')::bigint;
  v_remito := public.emitir_remito(v_doctor, array[v_orden]);
  v_total := (v_remito ->> 'total')::numeric;
  perform pg_temp.verificar(v_doctor, v_inicial + v_total, 'remito emitido');

  -- Caso 1: se cargó de más (el remito entero en vez de 1.000). Queda todo pagado.
  v_pago := (public.registrar_pago(v_doctor, v_total) ->> 'id')::bigint;
  perform pg_temp.verificar(v_doctor, v_inicial, 'pago cargado de más');

  perform public.corregir_pago(v_pago, 1000, 'Prueba: eran mil');
  perform pg_temp.verificar(v_doctor, v_inicial + v_total - 1000, 'caso 1: corregido para abajo');

  -- Caso 2: se corrige de nuevo, ahora para arriba (se había cargado de menos).
  perform public.corregir_pago(v_pago, v_total, 'Prueba: era el total');
  perform pg_temp.verificar(v_doctor, v_inicial, 'caso 2: corregido para arriba');

  -- Caso 3: el pago era de otro doctor: se lleva a cero.
  perform public.corregir_pago(v_pago, 0, 'Prueba: era de otro doctor');
  perform pg_temp.verificar(v_doctor, v_inicial + v_total, 'caso 3: corregido a cero');

  -- Caso 4: de cero a más que la deuda: lo que sobra queda a favor.
  perform public.corregir_pago(v_pago, v_total + 5000, 'Prueba: pagó de más');
  perform pg_temp.verificar(v_doctor, v_inicial - 5000, 'caso 4: queda a favor');

  -- El pago original no se tocó.
  if (select importe from public.movimientos_cc where id = v_pago) <> -v_total then
    raise exception 'FALLA: el pago original cambió de importe';
  end if;

  -- Sin motivo no se corrige.
  begin
    perform public.corregir_pago(v_pago, 1, '   ');
    raise exception 'FALLA: corrigió sin motivo';
  exception when others then
    get stacked diagnostics v_error = message_text;
    if v_error like 'FALLA%' then raise; end if;
  end;

  -- Con el mismo importe no hay nada que corregir.
  begin
    perform public.corregir_pago(v_pago, v_total + 5000, 'Prueba: igual');
    raise exception 'FALLA: corrigió sin diferencia';
  exception when others then
    get stacked diagnostics v_error = message_text;
    if v_error like 'FALLA%' then raise; end if;
  end;

  raise notice 'OK: la corrección de pagos deja el saldo y la antigüedad bien en todos los casos';
end;
$$;

rollback;
