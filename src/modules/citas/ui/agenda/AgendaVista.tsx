"use client";
// Pantalla "Mi agenda": guarda el día que se está viendo y las citas.
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { fechaATexto, fechaDesdeTexto } from "@/shared/utils/formato";
import { agendaDelDia, citasDelDia, proximoDiaConHorarios, resumenDia, siguienteEstado } from "../../reglas";
import type { CitaAgenda } from "../../types";
import { ListaDia } from "./ListaDia";
import { ResumenAgenda } from "./ResumenAgenda";
import { SelectorDia } from "./SelectorDia";

interface Props {
  bloques: BloqueDisponibilidad[];
  citasIniciales: CitaAgenda[];
}

/** "2026-12-03" -> "2026-12-04" */
function diaSiguiente(fecha: string): string {
  const f = fechaDesdeTexto(fecha);
  f.setDate(f.getDate() + 1);
  return fechaATexto(f);
}

export function AgendaVista({ bloques, citasIniciales }: Props) {
  const [hoy] = useState(() => fechaATexto(new Date()));
  // Abre en hoy, o en el próximo día que tenga horarios
  const [fecha, setFecha] = useState(() => proximoDiaConHorarios(bloques, hoy) ?? hoy);
  const [citas, setCitas] = useState(citasIniciales);
  const [aviso, setAviso] = useState<string | null>(null);

  const { renglones, canceladas } = agendaDelDia(bloques, citas, fecha);

  const cambiarDia = (nueva: string) => {
    setFecha(nueva);
    setAviso(null);
  };

  const avanzar = (cita: CitaAgenda) => {
    const nuevo = siguienteEstado(cita.estado);
    if (!nuevo) return;
    // TODO backend: PATCH /api/citas/:id con { estado: nuevo }
    setCitas((actuales) => actuales.map((c) => (c.id_cita === cita.id_cita ? { ...c, estado: nuevo } : c)));
    setAviso(`La cita de ${cita.cliente.nombre} quedó ${nuevo}.`);
  };

  return (
    <>
      <SelectorDia fecha={fecha} hoy={hoy} onCambiar={cambiarDia} />
      <ResumenAgenda {...resumenDia(citasDelDia(citas, fecha))} />

      {aviso && (
        <p role="status" className="mb-4 flex items-center gap-2 rounded-xl bg-seleccion px-4 py-3 text-sm font-semibold text-primario">
          <CheckCircle2 className="size-4 shrink-0" /> {aviso}
        </p>
      )}

      <ListaDia
        renglones={renglones}
        canceladas={canceladas}
        proximoDia={proximoDiaConHorarios(bloques, diaSiguiente(fecha))}
        onIrA={cambiarDia}
        onAvanzar={avanzar}
      />
    </>
  );
}
