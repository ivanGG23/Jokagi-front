// Llamadas al backend del módulo de citas (y lo que necesita Agendar).
// Con NEXT_PUBLIC_USAR_MOCK distinto de "false" se usan los datos de prueba (mock.ts).
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";
import { api, ErrorApi } from "@/shared/api/cliente";
import { fechaATexto } from "@/shared/utils/formato";
import { bloquesDePrueba, bloquesGeneral, citasGeneral, estilistasDePrueba, estilistasGeneral, FECHA_DEMO } from "./mock";
import type { CitaAgenda, ClienteCita, Estilista, SeleccionCita } from "./types";

const USAR_MOCK = process.env.NEXT_PUBLIC_USAR_MOCK !== "false";

/** GET /api/estilistas */
export async function listarEstilistas(): Promise<Estilista[]> {
  if (USAR_MOCK) return estilistasDePrueba;
  return api<Estilista[]>("/estilistas");
}

/** GET /api/disponibilidad?desde=AAAA-MM-DD  (bloques de todas las estilistas desde esa fecha) */
export async function listarDisponibilidad(desde: string): Promise<BloqueDisponibilidad[]> {
  if (USAR_MOCK) return bloquesDePrueba;
  return api<BloqueDisponibilidad[]>(`/disponibilidad?desde=${encodeURIComponent(desde)}`);
}

export interface RespuestaAgendar {
  mensaje: string;
  id_cita: number;
}

/** POST /api/citas  ·  el backend ejecuta agendar_cita() en la BD */
export async function agendarCita(sel: SeleccionCita): Promise<RespuestaAgendar> {
  if (USAR_MOCK) return { mensaje: "Cita de prueba", id_cita: 0 };
  return api<RespuestaAgendar>("/citas", {
    method: "POST",
    body: JSON.stringify({ id_disponibilidad: sel.idDisponibilidad, servicios: sel.servicios }),
  });
}

// ---------------------------------------------------------------------
// Agenda general del administrador
// ---------------------------------------------------------------------

export interface DatosAgendaGeneral {
  estilistas: Estilista[];
  bloques: BloqueDisponibilidad[];
  citas: CitaAgenda[];
  fechaInicial: string; // día que se muestra al abrir la pantalla
}

/** Días hacia atrás y hacia adelante que se cargan alrededor de hoy. */
const DIAS_ATRAS = 30;
const DIAS_ADELANTE = 120;

/**
 * Todo lo que pinta la Agenda general, en tres peticiones al mismo tiempo:
 * GET /api/estilistas, GET /api/disponibilidad y GET /api/citas (esta última pide sesión de administrador).
 */
export async function cargarAgendaGeneral(): Promise<DatosAgendaGeneral> {
  if (USAR_MOCK) {
    return { estilistas: estilistasGeneral, bloques: bloquesGeneral, citas: citasGeneral, fechaInicial: FECHA_DEMO };
  }
  const hoy = new Date();
  const mover = (dias: number) => {
    const f = new Date(hoy);
    f.setDate(f.getDate() + dias);
    return fechaATexto(f);
  };
  const filtro = `desde=${mover(-DIAS_ATRAS)}&hasta=${mover(DIAS_ADELANTE)}`;
  const [estilistas, bloques, citas] = await Promise.all([
    api<Estilista[]>("/estilistas"),
    api<BloqueDisponibilidad[]>(`/disponibilidad?${filtro}`),
    api<CitaAgenda[]>(`/citas?${filtro}`),
  ]);
  return { estilistas, bloques, citas, fechaInicial: fechaATexto(hoy) };
}

// ---------------------------------------------------------------------
// Agenda general del administrador
// ---------------------------------------------------------------------

export interface DatosAgendaGeneral {
  estilistas: Estilista[];
  bloques: BloqueDisponibilidad[];
  citas: CitaAgenda[];
  fechaInicial: string; // día que se muestra al abrir la pantalla
}

// En modo mock los cambios viven en memoria: al recargar la página vuelven al inicio.
let citasAgendaMock: CitaAgenda[] = [...citasGeneral];

/** Días hacia atrás y hacia adelante que se cargan alrededor de hoy. */
const DIAS_ATRAS = 30;
const DIAS_ADELANTE = 120;

/**
 * Todo lo que pinta la Agenda general, en tres peticiones al mismo tiempo:
 * GET /api/estilistas, GET /api/disponibilidad y GET /api/citas (esta última pide sesión de administrador).
 */
export async function cargarAgendaGeneral(): Promise<DatosAgendaGeneral> {
  if (USAR_MOCK) {
    return { estilistas: estilistasGeneral, bloques: bloquesGeneral, citas: [...citasAgendaMock], fechaInicial: FECHA_DEMO };
  }
  const hoy = new Date();
  const mover = (dias: number) => {
    const f = new Date(hoy);
    f.setDate(f.getDate() + dias);
    return fechaATexto(f);
  };
  const filtro = `desde=${mover(-DIAS_ATRAS)}&hasta=${mover(DIAS_ADELANTE)}`;
  const [estilistas, bloques, citas] = await Promise.all([
    api<Estilista[]>("/estilistas"),
    api<BloqueDisponibilidad[]>(`/disponibilidad?${filtro}`),
    api<CitaAgenda[]>(`/citas?${filtro}`),
  ]);
  return { estilistas, bloques, citas, fechaInicial: fechaATexto(hoy) };
}

/** PATCH /api/citas/:id  ·  el administrador cancela una cita y el backend libera el horario. */
export async function cancelarCita(idCita: number): Promise<void> {
  if (USAR_MOCK) {
    citasAgendaMock = citasAgendaMock.map((c) => (c.id_cita === idCita ? { ...c, estado: "cancelada" } : c));
    return;
  }
  await api(`/citas/${idCita}`, { method: "PATCH", body: JSON.stringify({ estado: "cancelada" }) });
}

/** Lo que el administrador elige en "Nueva cita manual". */
export interface NuevaCitaAdmin {
  servicio: Servicio;
  estilista: Estilista;
  bloque: BloqueDisponibilidad;
  cliente: ClienteCita;
}

/** POST /api/citas con id_usuario: el administrador agenda a nombre de un cliente (usa agendar_cita() de la BD). */
export async function agendarCitaAdmin({ servicio, estilista, bloque, cliente }: NuevaCitaAdmin): Promise<void> {
  if (USAR_MOCK) {
    const ocupado = citasAgendaMock.some(
      (c) => c.bloque.id_disponibilidad === bloque.id_disponibilidad && c.estado !== "cancelada",
    );
    if (ocupado) throw new ErrorApi("Ese horario acaba de ser reservado. Elige otro.", 409);
    const id = Math.max(0, ...citasAgendaMock.map((c) => c.id_cita)) + 1;
    citasAgendaMock = [
      ...citasAgendaMock,
      {
        id_cita: id,
        estado: "pendiente",
        fecha_creacion: fechaATexto(new Date()),
        bloque: { ...bloque, estado: "reservado" },
        estilista,
        servicios: [servicio],
        cliente,
      },
    ];
    return;
  }
  await api("/citas", {
    method: "POST",
    body: JSON.stringify({
      id_disponibilidad: bloque.id_disponibilidad,
      servicios: [servicio.id_servicio],
      id_usuario: cliente.id_usuario,
    }),
  });
}