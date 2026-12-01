"use client";
// Pie de la barra lateral (estilista y admin): quién tiene la sesión y "Cerrar sesión".
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { cerrarSesion } from "../sesion";
import { useUsuarioSesion } from "../useUsuarioSesion";

const ROTULOS: Record<string, string> = { estilista: "Estilista", administrador: "Administración", cliente: "Cliente" };

export function MenuUsuario() {
  const router = useRouter();
  const usuario = useUsuarioSesion();
  const [error, setError] = useState<string | null>(null);

  function salir() {
    setError(null);
    try {
      cerrarSesion();
      router.replace("/");
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo cerrar la sesión.");
    }
  }

  return (
    <div className="space-y-3 px-3">
      {usuario && (
        <div className="flex items-center gap-3">
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
            {usuario.iniciales}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{usuario.nombre}</p>
            <p className="text-xs text-white/60">{ROTULOS[usuario.rol] ?? ""}</p>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={salir}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
      >
        <LogOut className="size-4" />
        Cerrar sesión
      </button>
      {error && <p role="alert" className="text-xs text-red-200">{error}</p>}
    </div>
  );
}
