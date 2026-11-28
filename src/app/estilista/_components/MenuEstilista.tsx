import { CalendarDays, Clock } from "lucide-react";
import { BarraLateral } from "@/shared/ui/BarraLateral";

export function MenuEstilista() {
  return (
    <BarraLateral
      seccion="Estilistas"
      enlaces={[
        { href: "/estilista/agenda", texto: "Mi agenda", icono: <CalendarDays size={16} /> },
        { href: "/estilista/disponibilidad", texto: "Mi disponibilidad", icono: <Clock size={16} /> },
      ]}
    />
  );
}
