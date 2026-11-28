import { ClipboardList, Sparkles, Users } from "lucide-react";
import { BarraLateral } from "@/shared/ui/BarraLateral";

export function MenuAdmin() {
  return (
    <BarraLateral
      seccion="Administración"
      enlaces={[
        { href: "/admin/citas", texto: "Agenda general", icono: <ClipboardList size={16} /> },
        { href: "/admin/servicios", texto: "Servicios", icono: <Sparkles size={16} /> },
        { href: "/admin/usuarios", texto: "Usuarios", icono: <Users size={16} /> },
      ]}
    />
  );
}
