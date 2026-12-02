import type { ReactNode } from "react";
import { ProtegerRuta } from "@/modules/auth/ui/ProtegerRuta";
import { MenuEstilista } from "./_components/MenuEstilista";

// Solo la estilista con sesión entra; sin sesión va a /login y con otro rol a su pantalla
export default function EstilistaLayout({ children }: { children: ReactNode }) {
  return (
    <ProtegerRuta rol="estilista">
      <div className="flex min-h-screen">
        <MenuEstilista />
        <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
      </div>
    </ProtegerRuta>
  );
}
