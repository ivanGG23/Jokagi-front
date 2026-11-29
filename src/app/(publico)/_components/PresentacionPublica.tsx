"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clasesBoton } from "@/shared/ui/Button";
import { UserRound } from "lucide-react";
import { obtenerToken } from "@/shared/api/cliente";
import { EVENTO_SESION } from "@/modules/auth/sesion";

function suscribirSesion(actualizar: () => void) {
  const alCambiar = (evento: StorageEvent) => {
    if (evento.key === "token" || evento.key === null) actualizar();
  };
  window.addEventListener("storage", alCambiar);
  window.addEventListener("focus", actualizar);
  window.addEventListener("pageshow", actualizar);
  window.addEventListener(EVENTO_SESION, actualizar);
  return () => {
    window.removeEventListener("storage", alCambiar);
    window.removeEventListener("focus", actualizar);
    window.removeEventListener("pageshow", actualizar);
    window.removeEventListener(EVENTO_SESION, actualizar);
  };
}

function leerToken() {
  try {
    return obtenerToken() || null;
  } catch {
    return null;
  }
}

// El servidor no conoce localStorage; espera a leerlo antes de mostrar los enlaces de visitante.
const tokenDelServidor = () => undefined;

export function PresentacionPublica({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const ruta = usePathname();
  const token = useSyncExternalStore(suscribirSesion, leerToken, tokenDelServidor);
  const visitante = token === null;
  const acceso = ruta === "/registro" || ruta === "/login";
  return (
    <div className="flex min-h-screen flex-col">
      {acceso ? (
        <header className="flex justify-center px-6 pt-6">
          <Link href="/" aria-label="JOKAGI Beauty, inicio" className="inline-flex items-center gap-2 text-marino">
            <span className="text-3xl font-bold tracking-tight">JOKAGI</span>
            <span className="text-[10px] font-semibold tracking-[0.15em] text-primario">BEAUTY</span>
          </Link>
        </header>
      ) : (
        <header className="border-b border-marino/5 bg-fondo">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-10">
            <Link href="/" aria-label="JOKAGI Beauty, inicio" className="inline-flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight">JOKAGI</span>
              <span className="text-[10px] font-semibold tracking-widest text-primario">BEAUTY</span>
            </Link>
            <nav aria-label="Navegación principal" className="flex items-center gap-1 text-xs text-gris">
              <Link href="/" aria-current={ruta === "/" ? "page" : undefined} className="rounded-full bg-crema px-4 py-2 font-semibold text-marino">Inicio</Link>
              <Link href="/#servicios" className="rounded-full px-3 py-2 hover:bg-crema">Servicios</Link>
              <Link href="/cliente/agendar" className="rounded-full px-3 py-2 hover:bg-crema">Agendar cita</Link>
              <Link href="/cliente/mis-citas" className="rounded-full px-3 py-2 hover:bg-crema">Mis citas</Link>
            </nav>
            <div className="flex items-center gap-3">
              {visitante && <>
                <Link href="/login" className={clasesBoton("blanco", "rounded-full px-4 py-2 text-xs")}>Iniciar sesión</Link>
                <Link href="/registro" className={clasesBoton("suave", "rounded-full px-4 py-2 text-xs")}>Crear cuenta</Link>
              </>}
              <Link href="/cliente/agendar" className={clasesBoton("primario", "rounded-full px-5 py-2 text-xs shadow-sm")}>Agendar cita</Link>
              <Link href="/login" aria-label="Acceder a mi cuenta" className="flex size-8 items-center justify-center rounded-full bg-marino text-white transition hover:bg-primario"><UserRound size={16} aria-hidden /></Link>
            </div>
          </div>
        </header>
      )}
      <main className="flex-1">{children}</main>
      {!acceso && footer}
    </div>
  );
}
