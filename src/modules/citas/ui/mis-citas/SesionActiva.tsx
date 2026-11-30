"use client";
// Pastilla "Sesión activa: <nombre>" con el usuario guardado al iniciar sesión.
import { useSyncExternalStore } from "react";
import { EVENTO_SESION } from "@/modules/auth/sesion";

function suscribir(avisar: () => void) {
  window.addEventListener("storage", avisar);
  window.addEventListener(EVENTO_SESION, avisar);
  return () => {
    window.removeEventListener("storage", avisar);
    window.removeEventListener(EVENTO_SESION, avisar);
  };
}

function leerNombre(): string | null {
  try {
    const usuario = JSON.parse(localStorage.getItem("usuario") ?? "null");
    return typeof usuario?.nombre === "string" ? usuario.nombre : null;
  } catch {
    return null;
  }
}

export function SesionActiva() {
  // En el servidor no hay localStorage: se pinta sin nombre y el navegador lo completa
  const nombre = useSyncExternalStore(suscribir, leerNombre, () => null);
  if (!nombre) return null;
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-superficie px-4 py-1.5 text-[13px] text-marino shadow-[0_1px_6px_rgba(15,42,71,0.06)]">
      <span aria-hidden className="size-2 rounded-full bg-primario" />
      Sesión activa: {nombre}
    </p>
  );
}
