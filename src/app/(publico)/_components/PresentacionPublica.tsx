"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clasesBoton } from "@/shared/ui/Button";

export function PresentacionPublica({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const ruta = usePathname();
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
        <header className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-extrabold tracking-tight">JOKAGI</Link>
          <nav className="flex items-center gap-2">
            <Link href="/login" className={clasesBoton("suave")}>Iniciar sesión</Link>
            <Link href="/registro" className={clasesBoton("primario")}>Crear cuenta</Link>
          </nav>
        </header>
      )}
      <main className="flex-1">{children}</main>
      {!acceso && footer}
    </div>
  );
}
