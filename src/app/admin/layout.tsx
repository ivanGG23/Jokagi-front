import type { ReactNode } from "react";
import { MenuAdmin } from "./_components/MenuAdmin";

// TODO: proteger la ruta (solo rol administrador) cuando exista la sesión
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <MenuAdmin />
      <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
    </div>
  );
}
