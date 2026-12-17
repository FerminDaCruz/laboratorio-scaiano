import { FILAS_POR_PAGINA } from "@/components/listado/pagina-listado";
import { centavosDesdeNumeric, numericParaPostgres, type Centavos } from "@/lib/money";
import { getSupabase, rpcNueva } from "@/lib/supabase";
import type { Orden, OrdenItem, Remito } from "@/lib/tipos";

/** Los datos del doctor que salen impresos en el remito, para la entrega. */
export type DoctorDelRemito = {
  nombre: string;
  ficha: number;
  domicilio: string | null;
  piso: string | null;
  departamento: string | null;
  localidad: string | null;
};

export type RemitoConDoctor = Remito & {
  doctor: DoctorDelRemito | null;
  lineas: number;
  /** Descuento (negativo) o recargo (positivo) aplicado al emitir. */
  ajuste: Centavos;
  ajuste_motivo: string | null;
};

/** Un trabajo de la orden, tal como se describe en el remito. */
export type ItemDeRemito = Pick<
  OrdenItem,
  "id" | "cantidad" | "piezas" | "posicion" | "subtotal" | "ajuste" | "ajuste_tipo" | "ajuste_valor" | "ajuste_motivo" | "importe"
> & { trabajo: { codigo: string; titulo: string } | null };

export type LineaRemito = {
  id: number;
  importe: Centavos;
  /** El importe de la línea ya incluye el ajuste de la orden; se muestra desglosado. */
  orden:
    | (Pick<Orden, "id" | "numero" | "paciente" | "fecha" | "color"> & {
        ajuste: Centavos;
        ajuste_pct: number | null;
        ajuste_motivo: string | null;
        /** Los trabajos de la orden, en el orden en que se cargaron. */
        items: ItemDeRemito[];
      })
    | null;
};

export type FiltrosRemitos = { doctorId: string; desde: string; hasta: string; pagina: number };

export async function listarRemitos(
  f: FiltrosRemitos,
): Promise<{ filas: RemitoConDoctor[]; total: number }> {
  let consulta = getSupabase()
    .from("remitos")
    .select(
      "*, doctores(nombre, ficha, domicilio, piso, departamento, localidad), remito_lineas(count)",
      { count: "exact" },
    )
    .order("numero", { ascending: false });

  if (f.doctorId) consulta = consulta.eq("doctor_id", Number(f.doctorId));
  if (f.desde) consulta = consulta.gte("fecha", f.desde);
  if (f.hasta) consulta = consulta.lte("fecha", f.hasta);

  const desde = f.pagina * FILAS_POR_PAGINA;
  const { data, error, count } = await consulta.range(desde, desde + FILAS_POR_PAGINA - 1);
  if (error) throw error;

  const filas = (data ?? []).map((fila) => {
    const { doctores, remito_lineas, ...resto } = fila as Record<string, unknown> & {
      total: number;
      doctores: DoctorDelRemito | null;
      remito_lineas: { count: number }[];
    };
    return {
      ...(resto as unknown as Remito),
      total: centavosDesdeNumeric(fila.total as number),
      ajuste: centavosDesdeNumeric(((fila as Record<string, unknown>).ajuste as number) ?? 0),
      ajuste_motivo: ((fila as Record<string, unknown>).ajuste_motivo as string) ?? null,
      doctor: doctores,
      lineas: remito_lineas?.[0]?.count ?? 0,
    };
  });

  return { filas, total: count ?? 0 };
}

export async function buscarRemitoPorNumero(numero: number): Promise<RemitoConDoctor | null> {
  const { data, error } = await getSupabase()
    .from("remitos")
    .select("*, doctores(nombre, ficha, domicilio, piso, departamento, localidad), remito_lineas(count)")
    .eq("numero", numero)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;

  const { doctores, remito_lineas, ...resto } = data as Record<string, unknown> & {
    total: number;
    doctores: DoctorDelRemito | null;
    remito_lineas: { count: number }[];
  };
  return {
    ...(resto as unknown as Remito),
    total: centavosDesdeNumeric(data.total as number),
    ajuste: centavosDesdeNumeric(((data as Record<string, unknown>).ajuste as number) ?? 0),
    ajuste_motivo: ((data as Record<string, unknown>).ajuste_motivo as string) ?? null,
    doctor: doctores,
    lineas: remito_lineas?.[0]?.count ?? 0,
  };
}

/** Un ítem de la orden, con los montos pasados a centavos. */
function aItemDeRemito(crudo: Record<string, unknown>): ItemDeRemito {
  const subtotal = centavosDesdeNumeric((crudo.subtotal as number) ?? 0);
  const ajuste = centavosDesdeNumeric((crudo.ajuste as number) ?? 0);
  return {
    id: crudo.id as number,
    cantidad: crudo.cantidad as number,
    piezas: (crudo.piezas as string) ?? null,
    posicion: crudo.posicion as number,
    subtotal,
    ajuste,
    ajuste_tipo: (crudo.ajuste_tipo as OrdenItem["ajuste_tipo"]) ?? null,
    ajuste_valor: (crudo.ajuste_valor as number) ?? null,
    ajuste_motivo: (crudo.ajuste_motivo as string) ?? null,
    importe: subtotal + ajuste,
    trabajo: (crudo.trabajos as ItemDeRemito["trabajo"]) ?? null,
  };
}

/** La orden de una línea, con el ajuste ya pasado a centavos y sus trabajos. */
function aOrdenDeLinea(cruda: unknown): LineaRemito["orden"] {
  if (!cruda) return null;
  const fila = cruda as Record<string, unknown>;
  const items = ((fila.orden_items as Record<string, unknown>[]) ?? [])
    .map(aItemDeRemito)
    .sort((a, b) => a.posicion - b.posicion);
  return {
    id: fila.id as number,
    numero: fila.numero as number,
    paciente: fila.paciente as string,
    fecha: fila.fecha as string,
    color: (fila.color as string) ?? null,
    ajuste: centavosDesdeNumeric((fila.ajuste as number) ?? 0),
    ajuste_pct: (fila.ajuste_pct as number) ?? null,
    ajuste_motivo: (fila.ajuste_motivo as string) ?? null,
    items,
  };
}

export async function listarLineasDeRemito(remitoId: number): Promise<LineaRemito[]> {
  const { data, error } = await getSupabase()
    .from("remito_lineas")
    .select(
      "id, importe, ordenes(id, numero, paciente, fecha, color, ajuste, ajuste_pct, ajuste_motivo, orden_items(id, cantidad, piezas, posicion, subtotal, ajuste, ajuste_tipo, ajuste_valor, ajuste_motivo, trabajos(codigo, titulo)))",
    )
    .eq("remito_id", remitoId);
  if (error) throw error;

  return (data ?? [])
    .map((fila) => ({
      id: fila.id as number,
      importe: centavosDesdeNumeric(fila.importe as number),
      orden: aOrdenDeLinea((fila as Record<string, unknown>).ordenes),
    }))
    .sort((a, b) => (a.orden?.numero ?? 0) - (b.orden?.numero ?? 0));
}

/** Órdenes de un doctor que todavía no entraron en un remito. */
export async function ordenesSinRemitir(doctorId: number) {
  const { data, error } = await getSupabase()
    .from("ordenes")
    .select("id, numero, paciente, fecha, total, estado")
    .eq("doctor_id", doctorId)
    .is("remito_id", null)
    .not("estado", "in", "(entregada,anulada)")
    .order("numero");
  if (error) throw error;
  return (data ?? []).map((o) => ({ ...o, total: centavosDesdeNumeric(o.total as number) }));
}

export async function emitirRemito(
  doctorId: number,
  ordenIds: number[],
  fecha: string,
  ajuste: Centavos = 0,
  ajusteMotivo = "",
): Promise<{ id: number; numero: number; total: Centavos; imputado: Centavos }> {
  const r = await rpcNueva<{ id: number; numero: number; total: number; imputado: number }>(
    "emitir_remito",
    {
      p_doctor_id: doctorId,
      p_orden_ids: ordenIds,
      p_fecha: fecha,
      p_ajuste: numericParaPostgres(ajuste),
      ...(ajusteMotivo.trim() !== "" ? { p_ajuste_motivo: ajusteMotivo.trim() } : {}),
    },
  );

  return {
    id: r.id,
    numero: r.numero,
    total: centavosDesdeNumeric(r.total),
    imputado: centavosDesdeNumeric(r.imputado ?? 0),
  };
}

export async function anularRemito(remitoId: number, motivo: string): Promise<void> {
  const { error } = await getSupabase().rpc("anular_remito", {
    p_remito_id: remitoId,
    p_motivo: motivo,
  });
  if (error) throw error;
}

export type ResumenCuenta = {
  saldoAnterior: Centavos;
  pagosMes: Centavos;
  esteTicket: Centavos;
  saldoTotal: Centavos;
};

/**
 * Bloque de cuenta corriente que lleva el remito, armado para que cierre a la vista:
 * saldo anterior − pagos del mes + este ticket = saldo total.
 * "Saldo anterior" es lo que el doctor debía sin contar los pagos del mes ni este
 * ticket: el cierre del mes pasado más lo facturado en el mes en otros remitos.
 */
export async function resumenDeCuenta(
  doctorId: number,
  fechaRemito: string,
  totalRemito: Centavos,
  remitoId: number,
): Promise<ResumenCuenta> {
  const { data, error } = await getSupabase()
    .from("movimientos_cc")
    .select("*")
    .eq("doctor_id", doctorId)
    .order("fecha");
  if (error) throw error;

  const inicioDeMes = `${fechaRemito.slice(0, 7)}-01`;
  let saldoAnterior = 0;
  let facturadoMes = 0;
  let pagosMes = 0;

  for (const m of data ?? []) {
    const importe = centavosDesdeNumeric(m.importe as number);
    const esEsteRemito = m.remito_id === remitoId && m.tipo === "remito";
    if (esEsteRemito) continue;

    if ((m.fecha as string) < inicioDeMes) {
      saldoAnterior += importe;
      continue;
    }
    // La corrección de un pago va con los pagos aunque suba la deuda: no es algo facturado.
    const correccionDePago = (m as Record<string, unknown>).corrige_movimiento_id != null;
    if (importe > 0 && !correccionDePago) facturadoMes += importe;
    else pagosMes += -importe;
  }

  const anterior = saldoAnterior + facturadoMes;
  return {
    saldoAnterior: anterior,
    pagosMes,
    esteTicket: totalRemito,
    saldoTotal: anterior - pagosMes + totalRemito,
  };
}
