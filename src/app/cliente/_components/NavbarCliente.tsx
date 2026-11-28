"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/shared/ui/Button";

const ENLACES = [
  { href: "/cliente/servicios", texto: "Servicios" },
  { href: "/cliente/agendar", texto: "Agendar cita" },
  { href: "/cliente/mis-citas", texto: "Mis citas" },
];

/** Menú exclusivo del cliente: sin "Iniciar sesión" y sin footer. */
export function NavbarCliente() {
  const ruta = usePathname();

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
      {/* TODO: conectar con el cierre de sesión */}
      <Button variante="suave">Cerrar sesión</Button>
    </header>
  );
}
