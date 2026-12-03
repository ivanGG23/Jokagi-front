import type { ReactNode } from "react";
import { NavbarCliente } from "./_components/NavbarCliente";
import { ProtegerRuta } from "@/modules/auth/ui/ProtegerRuta";

// Solo el cliente con sesión entra; sin sesión va a /login y con otro rol a su pantalla
export default function ClienteLayout({ children }: { children: ReactNode }) {
  return (
    <ProtegerRuta rol="cliente">  
      <div className="min-h-screen">
        <NavbarCliente />
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </div>
    </ProtegerRuta>
  );
}