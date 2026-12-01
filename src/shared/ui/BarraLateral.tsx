"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface EnlaceMenu {
  href: string;
  texto: string;
  icono?: ReactNode;
}

interface Props {
  seccion: string; // rótulo sobre los enlaces, ej. "Administración"
  enlaces: EnlaceMenu[];
  pie?: ReactNode; // parte de abajo, ej. el usuario con sesión y "Cerrar sesión"
}

/** Menú lateral común. Cada rol define sus enlaces en app/<rol>/_components/. */
export function BarraLateral({ seccion, enlaces, pie }: Props) {
  const ruta = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col self-start overflow-y-auto bg-marino px-3 py-5 text-white">
      <div className="mb-8 flex items-center gap-2 px-3">
        <span className="text-lg font-extrabold tracking-tight">JOKAGI</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">Studio Panel</span>
      </div>

      <nav className="flex-1">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-white/50">{seccion}</p>
        <ul className="space-y-1">
          {enlaces.map(({ href, texto, icono }) => (
            <li key={href}>
              <Link
                href={href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  ruta.startsWith(href) ? "bg-primario text-white" : "text-white/70 hover:bg-white/10"
                }`}
              >
                {icono}
                {texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {pie && <div className="border-t border-white/10 pt-4">{pie}</div>}
    </aside>
  );
}
