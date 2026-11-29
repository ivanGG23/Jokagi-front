"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/shared/ui/Button";
import { cerrarSesion } from "@/modules/auth/sesion";

const ENLACES = [
  { href: "/cliente/servicios", texto: "Servicios" },
  { href: "/cliente/agendar", texto: "Agendar cita" },
  { href: "/cliente/mis-citas", texto: "Mis citas" },
];

/** Menú exclusivo del cliente: sin "Iniciar sesión" y sin footer. */
export function NavbarCliente() {
  const ruta = usePathname();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  function salir() {
    setError(null);
    try {
      cerrarSesion();
      router.replace("/");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo cerrar la sesión. Inténtalo de nuevo.");
    }
  }

  return (
    <header className="flex items-center justify-between border-b border-marino/10 px-6 py-4">
      <Link href="/cliente/servicios" className="text-lg font-extrabold tracking-tight">
        JOKAGI
      </Link>
      <nav className="flex items-center gap-1">
        {ENLACES.map(({ href, texto }) => (
          <Link
            key={href}
            href={href}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              ruta.startsWith(href) ? "bg-celeste text-primario" : "text-marino/70 hover:bg-crema"
            }`}
          >
            {texto}
          </Link>
        ))}
      </nav>
      <div className="flex flex-col items-end gap-2">
        <Button variante="suave" onClick={salir}>Cerrar sesión</Button>
        {error && <p role="alert" className="max-w-xs text-right text-xs text-peligro">{error}</p>}
      </div>
    </header>
  );
}
