"use client";
// Pantalla "Mi agenda": guarda el día que se está viendo y las citas.
import { useState } from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { ErrorApi } from "@/shared/api/cliente";
import { fechaATexto, fechaDesdeTexto } from "@/shared/utils/formato";
import { cambiarEstadoCita } from "../../api";
import { citasPorConfirmar } from "../../pendiente";
import { agendaDelDia, citasDelDia, proximoDiaConHorarios, resumenDia, siguienteEstado } from "../../reglas";
import type { CitaAgenda } from "../../types";
import { AvisoPendientes } from "./AvisoPendientes";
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
  const [aviso, setAviso] = useState<{ texto: string; tipo: "ok" | "error" } | null>(null);

  const { renglones, canceladas } = agendaDelDia(bloques, citas, fecha);

  // Pendientes de todos los días: las de otros días se avisan arriba, y el total va en la tarjeta
  const pendientes = citasPorConfirmar(citas);
  const pendientesEnOtrosDias = pendientes.filter((c) => c.bloque.fecha !== fecha);

  const cambiarDia = (nueva: string) => {
    setFecha(nueva);
    setAviso(null);
  };

  const avanzar = async (cita: CitaAgenda) => {
    const nuevo = siguienteEstado(cita.estado);
    if (nuevo !== "confirmada" && nuevo !== "completada") return;
    try {
      await cambiarEstadoCita(cita.id_cita, nuevo); // PATCH /api/citas/:id
      setCitas((actuales) => actuales.map((c) => (c.id_cita === cita.id_cita ? { ...c, estado: nuevo } : c)));
      setAviso({ tipo: "ok", texto: `La cita de ${cita.cliente.nombre} quedó ${nuevo}.` });
    } catch (e) {
      setAviso({ tipo: "error", texto: e instanceof ErrorApi ? e.message : "No se pudo actualizar la cita. Inténtalo de nuevo." });
    }
  };

  return (
    <>
      <AvisoPendientes citas={pendientesEnOtrosDias} hoy={hoy} onVer={cambiarDia} />
      <SelectorDia fecha={fecha} hoy={hoy} onCambiar={cambiarDia} />
      <ResumenAgenda {...resumenDia(citasDelDia(citas, fecha))} porConfirmarTotal={pendientes.length} />

      {aviso && (
        <p
          role={aviso.tipo === "error" ? "alert" : "status"}
          className={`mb-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
            aviso.tipo === "error" ? "bg-peligro-suave text-peligro-texto" : "bg-seleccion text-primario"
          }`}
        >
          {aviso.tipo === "error" ? <CircleAlert className="size-4 shrink-0" /> : <CheckCircle2 className="size-4 shrink-0" />}
          {aviso.texto}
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