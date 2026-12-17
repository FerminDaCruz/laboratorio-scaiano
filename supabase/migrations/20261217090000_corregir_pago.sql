-- Corrección de un pago cargado con el importe equivocado.
--
-- Un pago no se edita ni se borra: el libro mayor es append-only. Si se cargó un importe
-- de más o de menos, se escribe el importe correcto y queda un asiento de ajuste por la
-- diferencia, atado al pago con `corrige_movimiento_id` y con el motivo en la referencia.
--
--   se cargó de más  → ajuste positivo (debe): la deuda vuelve a subir
--   se cargó de menos → ajuste negativo (haber): descuenta como un pago
--
-- El ajuste es el único tipo de asiento que entra en un mes cerrado, así que un pago se
-- puede corregir aunque su mes ya esté cerrado. El asiento lleva la fecha del día.
--
-- Se puede corregir más de una vez: cada corrección parte del importe vigente (el pago
-- más sus correcciones anteriores). Corregir a cero sirve para un pago cargado al doctor
-- equivocado: se lleva a cero y se registra en el doctor que corresponde.

alter table public.movimientos_cc
  add column corrige_movimiento_id bigint references public.movimientos_cc (id);

alter table public.movimientos_cc
  add constraint movimientos_cc_corrige_solo_ajustes
    check (corrige_movimiento_id is null or tipo = 'ajuste');

create index movimientos_cc_corrige_idx on public.movimientos_cc (corrige_movimiento_id);

comment on column public.movimientos_cc.corrige_movimiento_id is
  'En un ajuste: el pago cuyo importe corrige. La referencia lleva el motivo.';

create function public.corregir_pago(
  p_pago_id         bigint,
  p_importe_correcto numeric,
  p_motivo          text
)
returns json
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_pago       record;
  v_motivo     text := nullif(btrim(coalesce(p_motivo, '')), '');
  v_vigente    numeric(12,2);
  v_diferencia numeric(12,2);
  v_ajuste     bigint;
  v_libre      numeric(12,2);
  v_deuda      record;
begin
  if not public.es_staff() then
    raise exception 'No tenés permiso para corregir pagos' using errcode = '42501';
  end if;

  select * into v_pago from public.movimientos_cc where id = p_pago_id;
  if v_pago is null or v_pago.tipo <> 'pago' then
    raise exception 'No existe ese pago';
  end if;

  if v_motivo is null then
    raise exception 'La corrección de un pago necesita el motivo';
  end if;

  if p_importe_correcto is null or p_importe_correcto < 0 then
    raise exception 'El importe correcto no puede ser negativo';
  end if;

  -- Lo que vale hoy el pago: su importe más las correcciones anteriores.
  select -(v_pago.importe + coalesce(sum(m.importe), 0))
    into v_vigente
    from public.movimientos_cc m
   where m.corrige_movimiento_id = p_pago_id;

  -- importe > 0: se cargó de más y la deuda sube · importe < 0: se cargó de menos.
  v_diferencia := v_vigente - p_importe_correcto;
  if v_diferencia = 0 then
    raise exception 'El pago ya vale %: no hay nada que corregir', v_vigente;
  end if;

  insert into public.movimientos_cc (
    doctor_id, fecha, tipo, importe, referencia, corrige_movimiento_id, creado_por
  ) values (
    v_pago.doctor_id, current_date, 'ajuste', v_diferencia, v_motivo, p_pago_id, auth.uid()
  )
  returning id into v_ajuste;

  if v_diferencia > 0 then
    -- Se cargó de más: el pago había cancelado deudas que en realidad no se pagaron.
    -- Se sueltan las imputaciones del pago y el ajuste se cancela contra el propio pago,
    -- así el pago queda aplicando solo el importe correcto y las deudas que había tapado
    -- vuelven a figurar con su fecha original (la antigüedad sigue siendo real).
    delete from public.imputaciones i
     where i.movimiento_haber_id = p_pago_id
       and not exists (
         select 1 from public.movimientos_cc c
          where c.id = i.movimiento_debe_id and c.corrige_movimiento_id = p_pago_id
       );

    select disponible into v_libre from public.v_creditos_disponibles where id = p_pago_id;
    if coalesce(v_libre, 0) > 0 then
      insert into public.imputaciones (movimiento_debe_id, movimiento_haber_id, importe)
      values (v_ajuste, p_pago_id, least(v_libre, v_diferencia));
    end if;
  end if;

  -- Los créditos que quedaron libres (el resto del pago o el ajuste a favor) se aplican a
  -- las deudas pendientes, de la más vieja a la más nueva. Si no hay deudas, quedan a favor.
  for v_deuda in
    select id from public.v_deudas_pendientes
     where doctor_id = v_pago.doctor_id
     order by fecha, id
  loop
    exit when not exists (
      select 1 from public.v_creditos_disponibles where doctor_id = v_pago.doctor_id
    );
    perform public.imputar_credito_a_deuda(v_pago.doctor_id, v_deuda.id);
  end loop;

  return json_build_object(
    'id', v_ajuste,
    'pago_id', p_pago_id,
    'importe_anterior', v_vigente,
    'importe_correcto', p_importe_correcto,
    'diferencia', v_diferencia
  );
end;
$fn$;

revoke execute on function public.corregir_pago(bigint, numeric, text) from public;
revoke execute on function public.corregir_pago(bigint, numeric, text) from anon;
grant execute on function public.corregir_pago(bigint, numeric, text) to authenticated;

-- El cierre del mes cuenta la corrección de un pago dentro de "pagos", aunque suba la
-- deuda: no es algo facturado. Lo demás de la función no cambia.
create or replace function public.cerrar_periodo(
  p_anio smallint,
  p_mes  smallint
)
returns json
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_periodo_id bigint;
  v_desde      date;
  v_hasta      date;
  v_doctores   integer;
  v_abiertas   integer;
begin
  if not public.es_admin() then
    raise exception 'Solo un administrador puede cerrar el período' using errcode = '42501';
  end if;

  v_desde := make_date(p_anio, p_mes, 1);
  v_hasta := (v_desde + interval '1 month')::date;

  if v_desde > current_date then
    raise exception 'No se puede cerrar un período que todavía no empezó';
  end if;

  select id into v_periodo_id from public.periodos where anio = p_anio and mes = p_mes;
  if v_periodo_id is null then
    insert into public.periodos (anio, mes) values (p_anio, p_mes) returning id into v_periodo_id;
  elsif (select cerrado_en from public.periodos where id = v_periodo_id) is not null then
    raise exception 'El período %/% ya estaba cerrado', p_mes, p_anio;
  end if;

  -- Validación: no puede haber órdenes del mes sin entregar ni anular.
  select count(*) into v_abiertas
    from public.ordenes
   where fecha >= v_desde and fecha < v_hasta
     and estado not in ('entregada', 'anulada');

  insert into public.periodo_saldos (periodo_id, doctor_id, saldo_anterior, facturado, pagos, saldo_final)
  select v_periodo_id,
         d.id,
         coalesce(sum(m.importe) filter (where m.fecha < v_desde), 0),
         coalesce(sum(m.importe) filter (where m.fecha >= v_desde and m.fecha < v_hasta
                                           and m.importe > 0 and m.corrige_movimiento_id is null), 0),
         coalesce(-sum(m.importe) filter (where m.fecha >= v_desde and m.fecha < v_hasta
                                            and (m.importe < 0 or m.corrige_movimiento_id is not null)), 0),
         coalesce(sum(m.importe) filter (where m.fecha < v_hasta), 0)
    from public.doctores d
    left join public.movimientos_cc m on m.doctor_id = d.id
   group by d.id
  having coalesce(sum(m.importe) filter (where m.fecha < v_hasta), 0) <> 0
      or coalesce(count(m.id) filter (where m.fecha >= v_desde and m.fecha < v_hasta), 0) > 0;

  get diagnostics v_doctores = row_count;

  update public.periodos
     set cerrado_en = now(), cerrado_por = auth.uid()
   where id = v_periodo_id;

  return json_build_object(
    'periodo_id', v_periodo_id,
    'anio', p_anio,
    'mes', p_mes,
    'doctores', v_doctores,
    'ordenes_abiertas', v_abiertas
  );
end;
$fn$;

notify pgrst, 'reload schema';
