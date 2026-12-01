"use client";
// Círculo con las iniciales del cliente; al dar clic abre "Mi perfil" y "Cerrar sesión".
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, UserRound } from "lucide-react";
import { cerrarSesion } from "../sesion";
import { useUsuarioSesion } from "../useUsuarioSesion";

export function MenuCuenta() {
  const router = useRouter();
  const usuario = useUsuarioSesion();
  const [abierto, setAbierto] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const contenedor = useRef<HTMLDivElement>(null);

  // Se cierra al dar clic fuera o con la tecla Escape
  useEffect(() => {
    if (!abierto) return;
    const alClic = (e: MouseEvent) => {
      if (!contenedor.current?.contains(e.target as Node)) setAbierto(false);
    };
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    document.addEventListener("mousedown", alClic);
    document.addEventListener("keydown", alTecla);
    return () => {
      document.removeEventListener("mousedown", alClic);
      document.removeEventListener("keydown", alTecla);
    };
  }, [abierto]);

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
    <div ref={contenedor} className="relative">
      <button
        type="button"
        onClick={() => setAbierto((a) => !a)}
        aria-haspopup="menu"
        aria-expanded={abierto}
        aria-label={usuario ? `Cuenta de ${usuario.nombre}` : "Mi cuenta"}
        className="flex size-10 items-center justify-center rounded-full bg-marino text-sm font-bold text-white ring-offset-2 transition hover:ring-2 hover:ring-primario/40"
      >
        {usuario?.iniciales || <UserRound className="size-5" />}
      </button>

      {abierto && (
        <div role="menu" className="absolute right-0 z-30 mt-2 w-64 rounded-2xl bg-superficie p-2 shadow-[0_12px_32px_-8px_rgba(15,42,71,0.3)]">
          {usuario && (
            <div className="border-b border-borde px-3 pb-3 pt-2">
              <p className="truncate font-semibold text-marino">{usuario.nombre}</p>
              <p className="truncate text-xs text-gris">{usuario.correo}</p>
            </div>
          )}
          <Link
            href="/cliente/perfil"
            role="menuitem"
            onClick={() => setAbierto(false)}
            className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-marino hover:bg-crema"
          >
            <UserRound className="size-4" /> Mi perfil
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={salir}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-peligro-texto hover:bg-peligro-suave"
          >
            <LogOut className="size-4" /> Cerrar sesión
          </button>
          {error && <p role="alert" className="px-3 pb-2 text-xs text-peligro">{error}</p>}
        </div>
      )}
    </div>
  );
}
