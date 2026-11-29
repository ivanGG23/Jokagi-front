"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clasesBoton } from "@/shared/ui/Button";
import { UserRound } from "lucide-react";
import { obtenerToken } from "@/shared/api/cliente";
import { destinoPorRol, EVENTO_SESION, vigenciaDelToken } from "@/modules/auth/sesion";

function suscribirSesion(actualizar: () => void) {
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  const revisar = () => {
    actualizar();
    clearTimeout(temporizador);
    const sesion = vigenciaDelToken(leerToken());
    if (sesion) temporizador = setTimeout(revisar, Math.min(Math.max(sesion.exp * 1000 - Date.now(), 1), 2147483647));
  };
  const alCambiar = (evento: StorageEvent) => {
    if (evento.key === "token" || evento.key === null) revisar();
  };
  window.addEventListener("storage", alCambiar);
  window.addEventListener("focus", revisar);
  window.addEventListener("pageshow", revisar);
  window.addEventListener(EVENTO_SESION, revisar);
  revisar();
  return () => {
    clearTimeout(temporizador);
    window.removeEventListener("storage", alCambiar);
    window.removeEventListener("focus", revisar);
    window.removeEventListener("pageshow", revisar);
    window.removeEventListener(EVENTO_SESION, revisar);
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

function leerDestinoSesion() {
  const sesion = vigenciaDelToken(leerToken());
  return sesion ? destinoPorRol(sesion.rol) : null;
}

export function PresentacionPublica({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const ruta = usePathname();
  const router = useRouter();
  const destino = useSyncExternalStore(suscribirSesion, leerDestinoSesion, tokenDelServidor);
  const visitante = destino === null;
  const acceso = ruta === "/registro" || ruta === "/login";
  const redirigir = ruta === "/" && Boolean(destino);

  useEffect(() => {
    if (ruta === "/" && destino) router.replace(destino);
  }, [ruta, destino, router]);

  // No muestra la landing hasta conocer la sesión, ni mientras se redirige al usuario.
  if (ruta === "/" && (destino === undefined || redirigir)) {
    return <main className="flex min-h-screen items-center justify-center text-sm text-gris" role="status">{redirigir ? "Abriendo tu cuenta…" : "Cargando…"}</main>;
  }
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
