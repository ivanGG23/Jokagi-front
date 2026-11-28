import type { ReactNode } from "react";
import { NavbarCliente } from "./_components/NavbarCliente";

// TODO: proteger la ruta (solo rol cliente) cuando exista la sesión
export default function ClienteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <NavbarCliente />
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
