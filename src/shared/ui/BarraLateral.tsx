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
}

/** Menú lateral común. Cada rol define sus enlaces en app/<rol>/_components/. */
export function BarraLateral({ seccion, enlaces }: Props) {
  const ruta = usePathname();

  return (
    <aside className="flex w-60 shrink-0 flex-col bg-marino px-3 py-5 text-white">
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

      {/* TODO: nombre del usuario y botón de cerrar sesión cuando exista el login */}
      <p className="border-t border-white/10 px-3 pt-4 text-xs text-white/60">Sesión pendiente de conectar</p>
    </aside>
  );
}
