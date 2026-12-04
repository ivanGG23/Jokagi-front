"use client";
// Pantalla "Agenda general" del admin: filtros, calendario y disponibilidad.
import { useState } from "react";
import { ChevronLeft, ChevronRight, Funnel, Plus, SlidersHorizontal, UserSearch } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";
import { Button } from "@/shared/ui/Button";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { DIRECCION_JOKAGI } from "@/shared/utils/contacto";
import { fechaATexto, fechaDesdeTexto, formatearDiaMes, formatearFechaLarga } from "@/shared/utils/formato";
import { citasDelDia } from "../../reglas";
import type { CitaAgenda, ClienteCita, Estilista, EstadoCita } from "../../types";
import { CalendarioGeneral } from "./CalendarioGeneral";
import { ModalCancelarCita } from "./ModalCancelarCita";
import { ModalCitaManual, type DatosCitaManual } from "./ModalCitaManual";
import { PanelDisponibilidad } from "./PanelDisponibilidad";
import { SemanaGeneral } from "./SemanaGeneral";

interface Props {
  estilistas: Estilista[];
  bloques: BloqueDisponibilidad[];
  citas: CitaAgenda[];
  servicios: Servicio[];
  clientes: ClienteCita[];
  fechaInicial: string;
  /** Agenda la cita en el backend. Si falla debe lanzar el error (el modal muestra su mensaje). */
  onAgendar: (datos: DatosCitaManual) => Promise<void>;
  /** Cancela la cita en el backend. Si falla debe lanzar el error. */
  onCancelar: (cita: CitaAgenda) => Promise<void>;
}

const estados: Record<EstadoCita, string> = {
  pendiente: "Pendiente",
  confirmada: "Confirmada",
  completada: "Completada",
  cancelada: "Cancelada",
};

function moverDia(fecha: string, dias: number): string {
  const f = fechaDesdeTexto(fecha);
  f.setDate(f.getDate() + dias);
  return fechaATexto(f);
}

/** Los 7 días (lunes a domingo) de la semana en la que cae la fecha */
function diasDeLaSemana(fecha: string): string[] {
  const desdeLunes = (fechaDesdeTexto(fecha).getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => moverDia(fecha, i - desdeLunes));
}

const control = "flex items-center gap-2 rounded-lg bg-crema px-3 py-2 text-xs font-semibold";
const vacio = "rounded-2xl bg-superficie p-8 text-center text-sm text-gris";

export function AgendaGeneral({ estilistas, bloques, citas, servicios, clientes, fechaInicial, onAgendar, onCancelar }: Props) {
  const [fecha, setFecha] = useState(fechaInicial);
  const [vista, setVista] = useState<"dia" | "semana">("dia");
  const [idEstilista, setIdEstilista] = useState("todos");
  const [estado, setEstado] = useState<EstadoCita | "todos">("todos");
  const [verPanel, setVerPanel] = useState(true);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [citaACancelar, setCitaACancelar] = useState<CitaAgenda | null>(null);

  const bloquesHoy = bloques.filter((b) => b.fecha === fecha);
  const citasHoy = citasDelDia(citas, fecha);
  const visibles = estilistas.filter((e) => idEstilista === "todos" || String(e.id_estilista) === idEstilista);
  const bloquesVisibles = bloquesHoy.filter((b) => visibles.some((e) => e.id_estilista === b.id_estilista));
  const citasVisibles = citasHoy.filter((c) => estado === "todos" || c.estado === estado);

  const semana = diasDeLaSemana(fecha);
  const citasSemana = citas.filter(
    (c) => visibles.some((e) => e.id_estilista === c.estilista.id_estilista) && (estado === "todos" || c.estado === estado),
  );
  const esDia = vista === "dia";
  const salto = esDia ? 1 : 7; // las flechas avanzan un día o una semana

  const agendar = async (datos: DatosCitaManual) => {
    await onAgendar(datos); // si falla, el modal muestra el mensaje y sigue abierto
    // Muestra el día de la cita nueva, sin filtros que la oculten.
    setFecha(datos.bloque.fecha);
    setVista("dia");
    setIdEstilista("todos");
    setEstado("todos");
    setModalAbierto(false);
  };

  return (
    <>
      <EncabezadoSeccion
        etiqueta="Centro de operaciones"
        titulo="Agenda general del salón"
        descripcion={`Control centralizado de citas y disponibilidad de todos los estilistas en ${DIRECCION_JOKAGI}.`}
      >
        <Button variante="oscuro" onClick={() => setModalAbierto(true)}>
          <Plus size={16} /> Nueva cita manual
        </Button>
      </EncabezadoSeccion>

      <ModalCitaManual
        abierto={modalAbierto}
        servicios={servicios.filter((s) => s.activo)}
        clientes={clientes}
        estilistas={estilistas}
        bloques={bloques}
        citas={citas}
        fechaSugerida={fecha}
        onGuardar={agendar}
        onCerrar={() => setModalAbierto(false)}
      />
      <ModalCancelarCita cita={citaACancelar} onConfirmar={onCancelar} onCerrar={() => setCitaACancelar(null)} />
      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl bg-superficie p-3 shadow-sm">
        <div className={control}>
          <button type="button" aria-label={esDia ? "Día anterior" : "Semana anterior"} onClick={() => setFecha(moverDia(fecha, -salto))}>
            <ChevronLeft size={16} />
          </button>
          <span className="min-w-64 text-center text-sm font-bold">
            {esDia ? formatearFechaLarga(fecha) : `${formatearDiaMes(semana[0])} - ${formatearDiaMes(semana[6])}`}
          </span>
          <button type="button" aria-label={esDia ? "Día siguiente" : "Semana siguiente"} onClick={() => setFecha(moverDia(fecha, salto))}>
            <ChevronRight size={16} />
          </button>
        </div>

        <button type="button" onClick={() => setFecha(fechaATexto(new Date()))} className="rounded-lg bg-celeste px-3 py-2 text-xs font-semibold">
          Hoy
        </button>

        <div className="flex rounded-lg bg-crema p-1 text-xs font-semibold">
          {(["dia", "semana"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={vista === v}
              onClick={() => setVista(v)}
              className={`rounded-md px-3 py-1 ${vista === v ? "bg-superficie shadow-sm" : "text-gris"}`}
            >
              {v === "dia" ? "Día" : "Semana"}
            </button>
          ))}
        </div>

        <label className={control}>
          <UserSearch size={14} />
          <select aria-label="Estilista" value={idEstilista} onChange={(e) => setIdEstilista(e.target.value)} className="bg-transparent outline-none">
            <option value="todos">Todos los estilistas ({estilistas.length})</option>
            {estilistas.map((e) => (
              <option key={e.id_estilista} value={e.id_estilista}>{e.nombre}</option>
            ))}
          </select>
        </label>

        <label className={control}>
          <Funnel size={14} />
          <select aria-label="Estado" value={estado} onChange={(e) => setEstado(e.target.value as EstadoCita | "todos")} className="bg-transparent outline-none">
            <option value="todos">Todos los estados</option>
            {Object.entries(estados).map(([valor, texto]) => (
              <option key={valor} value={valor}>{texto}</option>
            ))}
          </select>
        </label>

        {esDia && (
          <button type="button" aria-pressed={verPanel} onClick={() => setVerPanel(!verPanel)} className={control}>
            <SlidersHorizontal size={14} /> Disponibilidad del turno
          </button>
        )}
      </div>

      {esDia ? (
        <div className={`grid items-start gap-4 ${verPanel ? "xl:grid-cols-[minmax(0,1fr)_18rem]" : ""}`}>
          {bloquesVisibles.length === 0 ? (
            <p className={vacio}>No hay horarios registrados para este día.</p>
          ) : (
            <CalendarioGeneral
              estilistas={visibles}
              bloques={bloquesVisibles}
              citas={citasVisibles}
              fecha={fecha}
              mostrarLibres={estado === "todos"}
              onCancelar={setCitaACancelar}
            />
          )}
          {verPanel && <PanelDisponibilidad estilistas={estilistas} bloques={bloquesHoy} citas={citasHoy} />}
        </div>
      ) : (
        <SemanaGeneral
          dias={semana}
          citas={citasSemana}
          onCancelar={setCitaACancelar}
          onElegirDia={(dia) => {
            setFecha(dia);
            setVista("dia");
          }}
        />
      )}
    </>
  );
}
