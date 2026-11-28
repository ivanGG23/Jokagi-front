import type { ReactNode } from "react";
import Link from "next/link";
import { clasesBoton } from "@/shared/ui/Button";
import { Footer } from "@/shared/ui/Footer";

export default function PublicoLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          JOKAGI
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/login" className={clasesBoton("suave")}>
            Iniciar sesión
          </Link>
          <Link href="/registro" className={clasesBoton("primario")}>
            Crear cuenta
          </Link>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
