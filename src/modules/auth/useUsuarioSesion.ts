"use client";
// Datos públicos del usuario con sesión (los guarda el login en localStorage).
// Se actualiza solo al iniciar o cerrar sesión, también desde otra pestaña.
import { useSyncExternalStore } from "react";
import { EVENTO_SESION } from "./sesion";

export interface UsuarioSesion {
  nombre: string;
  correo: string;
  telefono: string;
  rol: string;
  iniciales: string;
}

function suscribir(avisar: () => void) {
  window.addEventListener("storage", avisar);
  window.addEventListener(EVENTO_SESION, avisar);
  return () => {
    window.removeEventListener("storage", avisar);
    window.removeEventListener(EVENTO_SESION, avisar);
  };
}

// Se lee como texto para que React compare un valor simple (un objeto nuevo en cada lectura lo confundiría)
function leer(): string | null {
  try {
    return localStorage.getItem("usuario");
  } catch {
    return null;
  }
}

const texto = (v: unknown) => (typeof v === "string" ? v : "");

export function useUsuarioSesion(): UsuarioSesion | null {
  const guardado = useSyncExternalStore(suscribir, leer, () => null); // en el servidor no hay sesión
  try {
    const u = JSON.parse(guardado ?? "null");
    if (!u || !texto(u.nombre)) return null;
    const nombre = texto(u.nombre);
    const iniciales = nombre.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
    return { nombre, correo: texto(u.correo), telefono: texto(u.telefono), rol: texto(u.rol), iniciales };
  } catch {
    return null;
  }
}
