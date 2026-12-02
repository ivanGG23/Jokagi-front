import type { ReactNode } from "react";
import { ProtegerRuta } from "@/modules/auth/ui/ProtegerRuta";
import { MenuAdmin } from "./_components/MenuAdmin";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <ProtegerRuta rol="administrador">
      <div className="flex min-h-screen">
        <MenuAdmin />
        <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
      </div>
    </ProtegerRuta>
  );
}