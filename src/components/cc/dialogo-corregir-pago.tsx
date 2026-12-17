"use client";

import { useState } from "react";
import { toast } from "sonner";
import { corregirPago, type PagoListado } from "@/components/cc/consultas";
import { Campo } from "@/components/formulario/campo";
import { InputMonto } from "@/components/formulario/input-monto";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { alTeclearEnFormulario } from "@/hooks/use-atajos";
import { formatFechaCorta } from "@/lib/format";
import { centavosDesdeTexto, formatARS, textoDesdeCentavos } from "@/lib/money";

/**
 * Corrige el importe de un pago mal cargado. El pago no se edita: se escribe el importe
 * correcto y queda un ajuste por la diferencia, con el motivo, en la cuenta corriente.
 */
export function DialogoCorregirPago({
  pago,
  onCerrar,
  onCorregido,
}: {
  pago: PagoListado | null;
  onCerrar: () => void;
  onCorregido: () => void;
}) {
  return (
    <Dialog open={pago !== null} onOpenChange={(abierto) => !abierto && onCerrar()}>
      <DialogContent className="sm:max-w-md">
        {pago && <Formulario key={pago.id} pago={pago} onCerrar={onCerrar} onCorregido={onCorregido} />}
      </DialogContent>
    </Dialog>
  );
}

function Formulario({
  pago,
  onCerrar,
  onCorregido,
}: {
  pago: PagoListado;
  onCerrar: () => void;
  onCorregido: () => void;
}) {
  const [importe, setImporte] = useState(textoDesdeCentavos(pago.importeVigente));
  const [motivo, setMotivo] = useState("");
  const [errores, setErrores] = useState<{ importe?: string; motivo?: string }>({});
  const [guardando, setGuardando] = useState(false);

  const correcto = centavosDesdeTexto(importe);
  // Positivo: se había cargado de más y la deuda sube. Negativo: se había cargado de menos.
  const diferencia = correcto === null ? null : pago.importeVigente - correcto;

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    const nuevos: typeof errores = {};
    if (correcto === null) nuevos.importe = "El importe no es un monto válido.";
    else if (correcto < 0) nuevos.importe = "El importe no puede ser negativo.";
    else if (diferencia === 0) nuevos.importe = "Es el mismo importe: no hay nada que corregir.";
    if (motivo.trim() === "") nuevos.motivo = "Poné por qué se corrige el pago.";
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0 || correcto === null) return;

    setGuardando(true);
    try {
      await corregirPago({ pagoId: pago.id, importeCorrecto: correcto, motivo: motivo.trim() });
      toast.success(`Pago corregido a ${formatARS(correcto)}`);
      onCorregido();
    } catch {
      toast.error("No se pudo corregir el pago. Revisá la conexión y probá de nuevo.", {
        duration: Infinity,
      });
      setGuardando(false);
    }
  }

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={guardar} onKeyDown={alTeclearEnFormulario}>
      <DialogHeader>
        <DialogTitle>Corregir pago</DialogTitle>
        <DialogDescription>
          {pago.doctor?.nombre ?? "—"} · {formatFechaCorta(pago.fecha)} · vale hoy{" "}
          <span className="tabular-nums">{formatARS(pago.importeVigente)}</span>. El pago no se
          borra: queda un ajuste por la diferencia en la cuenta corriente.
        </DialogDescription>
      </DialogHeader>

      <Campo
        id="importe-correcto"
        etiqueta="Importe correcto"
        error={errores.importe}
        ayuda={
          diferencia === null || diferencia === 0
            ? "Lo que realmente pagó, en pesos."
            : diferencia > 0
              ? `Se había cargado de más: la deuda sube ${formatARS(diferencia)}.`
              : `Se había cargado de menos: la deuda baja ${formatARS(-diferencia)}.`
        }
        requerido
      >
        <InputMonto
          id="importe-correcto"
          className="w-44"
          valor={importe}
          invalido={Boolean(errores.importe)}
          onCambio={setImporte}
          autoFocus
        />
      </Campo>

      <Campo id="motivo-correccion" etiqueta="Motivo" error={errores.motivo} requerido>
        <Input
          id="motivo-correccion"
          value={motivo}
          aria-invalid={errores.motivo ? true : undefined}
          placeholder="Por ejemplo: se cargó 100.000 en vez de 10.000"
          onChange={(e) => setMotivo(e.target.value)}
        />
      </Campo>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCerrar} disabled={guardando}>
          Cancelar
        </Button>
        <Button type="submit" disabled={guardando}>
          {guardando ? "Guardando…" : "Guardar corrección"}
        </Button>
      </DialogFooter>
    </form>
  );
}
