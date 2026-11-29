import type { Rol } from "../types";
import { textoRol } from "../reglas";

const estilos: Record<Rol, string> = {
  estilista: "bg-marino text-white",
  cliente: "bg-crema text-marino",
  administrador: "bg-primario text-white",
};

export function InsigniaRol({ rol }: { rol: Rol }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${estilos[rol]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {textoRol(rol)}
    </span>
  );
}