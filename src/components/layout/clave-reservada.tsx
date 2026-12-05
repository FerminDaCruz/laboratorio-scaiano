"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { rpcNueva } from "@/lib/supabase";

/**
 * Las páginas con plata del laboratorio (Inicio y Liquidaciones) piden una clave
 * aparte del login. Es una cortina, no seguridad: la clave se verifica en la base
 * (`verificar_clave_reservada`), pero los datos siguen protegidos solo por RLS.
 *
 * Una vez abierta, queda abierta en esta pestaña hasta cerrarla.
 */
const CLAVE_DESBLOQUEO = "lab:clave-reservada";

const esquema = z.object({
  clave: z.string().min(1, "Ingresá la clave."),
});

type Datos = z.infer<typeof esquema>;

function yaDesbloqueado(): boolean {
  try {
    return sessionStorage.getItem(CLAVE_DESBLOQUEO) === "ok";
  } catch {
    return false;
  }
}

function recordarDesbloqueo() {
  try {
    sessionStorage.setItem(CLAVE_DESBLOQUEO, "ok");
  } catch {
    // sin almacenamiento: se vuelve a pedir al cambiar de página
  }
}

export function ClaveReservada({ children }: { children: React.ReactNode }) {
  // null hasta leer sessionStorage, que no existe en el prerender
  const [abierto, setAbierto] = useState<boolean | null>(null);

  useEffect(() => {
    setAbierto(yaDesbloqueado());
  }, []);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Datos>({
    resolver: zodResolver(esquema),
    defaultValues: { clave: "" },
  });

  async function verificar(datos: Datos) {
    let valida: boolean;
    try {
      valida = await rpcNueva<boolean>("verificar_clave_reservada", { p_clave: datos.clave });
    } catch {
      toast.error("No se pudo verificar la clave. Revisá la conexión y probá de nuevo.", {
        duration: Infinity,
      });
      return;
    }
    if (!valida) {
      setError("clave", { message: "La clave no es correcta." });
      return;
    }
    recordarDesbloqueo();
    setAbierto(true);
  }

  if (abierto === null) return <Skeleton className="h-40 w-full max-w-sm" />;
  if (abierto) return children;

  return (
    <div className="flex justify-center pt-12">
      <div className="w-full max-w-sm rounded-lg border border-border bg-surface p-4 shadow-sm">
        <h1 className="text-xl font-semibold">Página reservada</h1>
        <p className="mt-1 text-ink-2">Ingresá la clave para ver esta página.</p>

        <form className="mt-6 flex flex-col gap-3" noValidate onSubmit={handleSubmit(verificar)}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="clave">Clave</Label>
            <Input
              id="clave"
              type="password"
              autoComplete="off"
              autoFocus
              aria-invalid={errors.clave ? true : undefined}
              aria-describedby={errors.clave ? "clave-error" : undefined}
              {...register("clave")}
            />
            {errors.clave && (
              <p id="clave-error" className="text-xs text-danger">
                {errors.clave.message}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-3">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Verificando…" : "Ver página"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
