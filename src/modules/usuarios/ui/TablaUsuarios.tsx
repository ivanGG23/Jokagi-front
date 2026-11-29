import { ChevronLeft, ChevronRight } from "lucide-react";
import { codigoUsuario, formatearTelefono, iniciales } from "../reglas";
import type { Usuario } from "../types";
import { InsigniaRol } from "./InsigniaRol";

interface Props {
  usuarios: Usuario[]; // solo los de la página actual
  total: number; // cuántos coinciden con el filtro
  totalGeneral: number; // cuántos hay en total
  pagina: number;
  paginas: number;
  cargando: boolean;
  error: string | null;
  onCambiarPagina: (pagina: number) => void;
  onConsultar: (usuario: Usuario) => void;
  onEditar: (usuario: Usuario) => void;
}

const COLUMNAS = "grid grid-cols-[1.6fr_1.6fr_1fr_1fr_1.3fr_120px] items-center gap-3 px-5";

export function TablaUsuarios(p: Props) {
  const hayDatos = !p.cargando && !p.error;
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
      <div className="min-w-[860px]">
        <div className={`${COLUMNAS} bg-crema py-3 text-[11px] font-bold uppercase tracking-wide text-marino/70`}>
          <span>Nombre completo</span>
          <span>Correo electrónico</span>
          <span>Teléfono</span>
          <span>Rol</span>
          <span>Especialidad</span>
          <span className="text-right">Acciones</span>
        </div>

        {p.cargando && <p className="px-5 py-10 text-center text-sm text-marino/60">Cargando usuarios...</p>}
        {!p.cargando && p.error && <p className="px-5 py-10 text-center text-sm text-peligro">{p.error}</p>}
        {hayDatos && p.usuarios.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-marino/60">Ningún usuario coincide con la búsqueda.</p>
        )}

        {hayDatos &&
          p.usuarios.map((u) => (
            <div key={u.id_usuario} className={`${COLUMNAS} border-t border-crema py-4 text-sm`}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-celeste text-xs font-bold text-primario">
                  {iniciales(u.nombre)}
                </span>
                <div>
                  <p className="font-semibold leading-tight">{u.nombre}</p>
                  <p className="text-[10px] font-semibold text-marino/50">ID: {codigoUsuario(u.id_usuario)}</p>
                </div>
              </div>
              <span className="break-all text-marino/80">{u.correo}</span>
              <span>{formatearTelefono(u.telefono)}</span>
              <span>
                <InsigniaRol rol={u.rol} />
              </span>
              <span className="text-marino/80">{u.especialidad ?? "—"}</span>
              <div className="flex justify-end gap-4 text-xs font-semibold">
                <button type="button" onClick={() => p.onConsultar(u)} className="text-marino/70 hover:underline">
                  Consultar
                </button>
                <button type="button" onClick={() => p.onEditar(u)} className="text-primario hover:underline">
                  Editar
                </button>
              </div>
            </div>
          ))}

        {hayDatos && (
          <div className="flex items-center justify-between border-t border-crema px-5 py-4 text-xs text-marino/70">
            <span>
              Mostrando {p.usuarios.length} de {p.total}
              {p.total !== p.totalGeneral && ` (${p.totalGeneral} en total)`} registros de usuarios
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Página anterior"
                disabled={p.pagina <= 1}
                onClick={() => p.onCambiarPagina(p.pagina - 1)}
                className="rounded p-1 hover:bg-crema disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="rounded bg-celeste px-2 py-0.5 font-bold text-marino">{p.pagina}</span>
              <span>de {p.paginas}</span>
              <button
                type="button"
                aria-label="Página siguiente"
                disabled={p.pagina >= p.paginas}
                onClick={() => p.onCambiarPagina(p.pagina + 1)}
                className="rounded p-1 hover:bg-crema disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}