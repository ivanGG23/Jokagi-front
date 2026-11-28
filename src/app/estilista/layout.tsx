import type { ReactNode } from "react";
import { MenuEstilista } from "./_components/MenuEstilista";

// TODO: proteger la ruta (solo rol estilista) cuando exista la sesión
export default function EstilistaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <MenuEstilista />
      <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
    </div>
  );
}
