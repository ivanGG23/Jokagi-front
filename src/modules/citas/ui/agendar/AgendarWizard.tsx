"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";
import { ErrorApi } from "@/shared/api/cliente";
import { Button } from "@/shared/ui/Button";
import { agendarCita } from "../../api";
import { alternarServicio, totalesDeServicios } from "../../reglas";
import type { Estilista, PasoAgendar, SeleccionCita } from "../../types";
import { BloquesHorario } from "./BloquesHorario";
import { Calendario } from "./Calendario";
import { CitaAgendada } from "./CitaAgendada";
import { PasoConfirmar } from "./PasoConfirmar";
import { PasoServicios } from "./PasoServicios";
import { ResumenCita } from "./ResumenCita";
import { SelectorEstilista } from "./SelectorEstilista";
import { Stepper } from "./Stepper";

interface Props {
  servicios: Servicio[];
  estilistas: Estilista[];
  bloquesIniciales: BloqueDisponibilidad[];
  serviciosIniciales?: number[]; // ids que llegan desde el catálogo de Servicios
}

const SELECCION_VACIA: SeleccionCita = { servicios: [], idEstilista: null, fecha: null, idDisponibilidad: null };

/** Asistente de 3 pasos para agendar una cita: guarda lo que el cliente elige y qué paso se ve. */
export function AgendarWizard({ servicios, estilistas, bloquesIniciales, serviciosIniciales = [] }: Props) {
  const [paso, setPaso] = useState<PasoAgendar>(1);
  const [sel, setSel] = useState<SeleccionCita>({ ...SELECCION_VACIA, servicios: serviciosIniciales });
  const [bloques, setBloques] = useState(bloquesIniciales);
  const [confirmada, setConfirmada] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<{ mensaje: string; iniciarSesion?: boolean } | null>(null);

  // ---- Lo que se muestra a partir de la selección ----
  const serviciosElegidos = servicios.filter((s) => sel.servicios.includes(s.id_servicio));
  const { duracion, precio } = totalesDeServicios(serviciosElegidos);
  const estilista = estilistas.find((e) => e.id_estilista === sel.idEstilista);
  const bloque = bloques.find((b) => b.id_disponibilidad === sel.idDisponibilidad);

  // Días con al menos un bloque disponible del estilista elegido
  const bloquesDelEstilista = bloques.filter((b) => b.id_estilista === sel.idEstilista);
  const fechasDisponibles = new Set(bloquesDelEstilista.filter((b) => b.estado === "disponible").map((b) => b.fecha));
  // El calendario abre en el mes de la fecha elegida o del primer día con horarios
  const fechaInicialCalendario =
    sel.fecha ?? [...fechasDisponibles].sort()[0] ?? [...bloques].map((b) => b.fecha).sort()[0];

  const irAPaso = (nuevo: PasoAgendar) => {
    setPaso(nuevo);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cambiar de estilista borra la fecha y el horario; cambiar de fecha borra el horario
  const elegirEstilista = (id: number) =>
    setSel((s) => (s.idEstilista === id ? s : { ...s, idEstilista: id, fecha: null, idDisponibilidad: null }));
  const elegirFecha = (fecha: string) => setSel((s) => ({ ...s, fecha, idDisponibilidad: null }));
  const elegirBloque = (id: number) => setSel((s) => ({ ...s, idDisponibilidad: id }));

  const confirmarCita = async () => {
    if (enviando) return;
    setEnviando(true);
    setError(null);
    try {
      await agendarCita(sel); // POST /api/citas -> agendar_cita() en la BD
      setConfirmada(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      if (e instanceof ErrorApi && e.status === 401) {
        setError({ mensaje: "Para agendar necesitas iniciar sesión.", iniciarSesion: true });
      } else if (e instanceof ErrorApi && e.status === 409) {
        // Otro cliente lo tomó (o ya pasó): se marca como ocupado y se regresa a elegir horario
        setBloques((bs) => bs.map((b) => (b.id_disponibilidad === sel.idDisponibilidad ? { ...b, estado: "reservado" } : b)));
        setSel((s) => ({ ...s, idDisponibilidad: null }));
        setError({ mensaje: e.message });
        irAPaso(2);
      } else {
        setError({ mensaje: e instanceof ErrorApi ? e.message : "No pudimos agendar tu cita. Inténtalo de nuevo." });
      }
    } finally {
      setEnviando(false);
    }
  };

  // ¿Se puede pasar al siguiente paso?
  const puedeAvanzar = {
    1: sel.servicios.length > 0,
    2: bloque !== undefined,
    3: bloque !== undefined && sel.servicios.length > 0,
  }[paso];

  // Botón del resumen según el paso
  const resumen = {
    1: { texto: "Continuar", accion: () => irAPaso(2) },
    2: { texto: "Confirmar selección", accion: () => irAPaso(3) },
    3: { texto: enviando ? "Agendando…" : "Confirmar cita", accion: confirmarCita },
  }[paso];

  if (confirmada && bloque && estilista) {
    return <CitaAgendada bloque={bloque} estilista={estilista} />;
  }

  return (
    <div>
      <Stepper pasoActual={paso} />

      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-12">
          {paso === 1 && (
            <PasoServicios
              servicios={servicios}
              seleccionados={sel.servicios}
              onAlternar={(id) => setSel((s) => alternarServicio(s, id, servicios, bloques))}
            />
          )}

          {paso === 2 && (
            <>
              <SelectorEstilista estilistas={estilistas} seleccionado={sel.idEstilista} onSeleccionar={elegirEstilista} />
              <Calendario
                key={sel.idEstilista ?? "sin-estilista"}
                fechasDisponibles={fechasDisponibles}
                seleccionada={sel.fecha}
                onSeleccionar={elegirFecha}
                fechaInicial={fechaInicialCalendario}
                deshabilitado={sel.idEstilista === null}
              />
              <BloquesHorario
                bloques={bloquesDelEstilista.filter((b) => b.fecha === sel.fecha)}
                fecha={sel.fecha}
                duracionRequerida={duracion}
                seleccionado={sel.idDisponibilidad}
                onSeleccionar={elegirBloque}
              />
            </>
          )}

          {paso === 3 && (
            <PasoConfirmar estilista={estilista} bloque={bloque} servicios={serviciosElegidos} duracionTotal={duracion} />
          )}

          {error && (
            <p role="alert" className="rounded-xl bg-peligro-suave px-4 py-3 text-sm font-semibold text-peligro-texto">
              {error.mensaje}{" "}
              {error.iniciarSesion && (
                <Link href="/login" className="underline">
                  Iniciar sesión
                </Link>
              )}
            </p>
          )}

          {/* Navegación inferior */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            {paso > 1 ? (
              <Button forma="pildora" variante="blanco" onClick={() => irAPaso((paso - 1) as PasoAgendar)}>
                <ArrowLeft className="size-4" />
                Atrás: {paso === 2 ? "Servicios" : "Horario"}
              </Button>
            ) : (
              <span />
            )}
            {paso < 3 && (
              <Button forma="pildora" className="px-9" disabled={!puedeAvanzar} onClick={() => irAPaso((paso + 1) as PasoAgendar)}>
                Continuar: {paso === 1 ? "Horario y Estilista" : "Revisar y Confirmar"}
                <ArrowRight className="size-4" />
              </Button>
            )}
          </div>
        </div>

        <ResumenCita
          estilista={estilista}
          bloque={bloque}
          servicios={serviciosElegidos}
          duracionTotal={duracion}
          precioTotal={precio}
          textoBoton={resumen.texto}
          onConfirmar={resumen.accion}
          botonDeshabilitado={!puedeAvanzar || enviando}
        />
      </div>
    </div>
  );
}
