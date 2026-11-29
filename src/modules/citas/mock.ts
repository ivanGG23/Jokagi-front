// =====================================================================
//  DATOS DE PRUEBA (temporal)
//  Sirven para construir las pantallas sin depender del backend. Cuando
//  exista la API, las páginas usarán modules/citas/api.ts y este archivo
//  se borra.
// =====================================================================
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { serviciosDePrueba } from "@/modules/servicios/mock";
import type { CitaAgenda, CitaDetalle, EstadoCita, Estilista } from "./types";


export const estilistasDePrueba: Estilista[] = [
  { id_estilista: 1, nombre: "Camila Morales", especialidad: "Especialista en Colorimetría & Balayage" },
  { id_estilista: 2, nombre: "Rodrigo Valdés", especialidad: "Corte de Autor y Texturas" },
];

// Fechas fijas en el futuro (diciembre 2026) para que siempre haya horarios.
let siguienteId = 1;
const bloque = (
  id_estilista: number,
  fecha: string,
  inicio: string,
  fin: string,
  estado: BloqueDisponibilidad["estado"] = "disponible",
): BloqueDisponibilidad => ({
  id_disponibilidad: siguienteId++,
  id_estilista,
  fecha,
  hora_inicio: `${inicio}:00`,
  hora_fin: `${fin}:00`,
  estado,
});

export const bloquesDePrueba: BloqueDisponibilidad[] = [
  // Camila Morales
  bloque(1, "2026-12-03", "10:00", "12:45"),
  bloque(1, "2026-12-03", "13:00", "15:45"),
  bloque(1, "2026-12-03", "16:00", "18:45"),
  bloque(1, "2026-12-03", "19:00", "20:00"), // muy corto para 2h 45m
  bloque(1, "2026-12-04", "10:00", "12:00"),
  bloque(1, "2026-12-04", "12:30", "15:30", "reservado"),
  bloque(1, "2026-12-04", "16:00", "19:00"),
  bloque(1, "2026-12-05", "09:00", "12:00"),
  bloque(1, "2026-12-08", "10:00", "13:00"),
  bloque(1, "2026-12-08", "15:00", "18:00"),
  bloque(1, "2026-12-10", "11:00", "14:00"),
  bloque(1, "2026-12-11", "10:00", "12:45", "reservado"),
  bloque(1, "2026-12-11", "16:00", "19:00"),
  bloque(1, "2026-12-15", "10:00", "13:00"),
  bloque(1, "2026-12-17", "12:00", "15:00"),
  bloque(1, "2026-12-18", "09:00", "11:00"),
  bloque(1, "2026-12-18", "11:30", "14:30"),
  // Rodrigo Valdés
  bloque(2, "2026-12-02", "10:00", "11:00"),
  bloque(2, "2026-12-02", "12:00", "14:00"),
  bloque(2, "2026-12-03", "15:00", "18:00"),
  bloque(2, "2026-12-07", "10:00", "13:00"),
  bloque(2, "2026-12-09", "10:00", "11:30"),
  bloque(2, "2026-12-09", "16:00", "19:00"),
  bloque(2, "2026-12-12", "09:00", "12:00", "reservado"),
  bloque(2, "2026-12-14", "13:00", "16:00"),
  bloque(2, "2026-12-16", "10:00", "13:00"),
];

// ---------------------------------------------------------------------
// Mis citas
// ---------------------------------------------------------------------

/** Cliente con la sesión iniciada (luego vendrá de la sesión real) */
export const clienteDePrueba = { id_usuario: 4, nombre: "Mariana Lozano" };

const servicio = (id: number) => serviciosDePrueba.find((s) => s.id_servicio === id)!;
const [camila, rodrigo] = estilistasDePrueba;
// Estilistas que solo aparecen en el historial
const sofia: Estilista = { id_estilista: 3, nombre: "Sofía Mendoza", especialidad: "Tratamientos capilares" };
const valeria: Estilista = { id_estilista: 4, nombre: "Valeria Rivas", especialidad: "Manicure y pedicure" };

const reservado = (id: number, id_estilista: number, fecha: string, inicio: string, fin: string): BloqueDisponibilidad => ({
  id_disponibilidad: id,
  id_estilista,
  fecha,
  hora_inicio: `${inicio}:00`,
  hora_fin: `${fin}:00`,
  estado: "reservado",
});

export const citasDePrueba: CitaDetalle[] = [
  // Próximas
  {
    id_cita: 21,
    estado: "confirmada",
    fecha_creacion: "2026-11-20",
    bloque: reservado(1, 1, "2026-12-03", "10:00", "12:45"),
    estilista: camila,
    servicios: [servicio(1), servicio(2)],
  },
  {
    id_cita: 24,
    estado: "pendiente",
    fecha_creacion: "2026-11-25",
    bloque: reservado(26, 2, "2026-12-16", "10:00", "13:00"),
    estilista: rodrigo,
    servicios: [servicio(6)],
  },
  // Historial
  {
    id_cita: 17,
    estado: "completada",
    fecha_creacion: "2026-09-01",
    bloque: reservado(90, 3, "2026-09-12", "11:00", "12:00"),
    estilista: sofia,
    servicios: [servicio(3)],
  },
  {
    id_cita: 12,
    estado: "cancelada",
    fecha_creacion: "2026-07-28",
    bloque: { ...reservado(71, 4, "2026-08-03", "16:00", "17:30"), estado: "disponible" },
    estilista: valeria,
    servicios: [servicio(4)],
  },
  {
    id_cita: 8,
    estado: "completada",
    fecha_creacion: "2026-06-10",
    bloque: reservado(55, 1, "2026-06-18", "12:00", "12:30"),
    estilista: camila,
    servicios: [servicio(5)],
  },
];

// ---------------------------------------------------------------------
// Agenda de la estilista (Camila Morales)
// ---------------------------------------------------------------------

/** Toma un bloque de bloquesDePrueba y lo marca como reservado (en la BD lo hace agendar_cita()) */
const ocupar = (idBloque: number): BloqueDisponibilidad => ({
  ...bloquesDePrueba.find((b) => b.id_disponibilidad === idBloque)!,
  estado: "reservado",
});

const mariana = { id_usuario: 4, nombre: "Mariana Lozano", telefono: "9611234567" };
const sofiaR = { id_usuario: 7, nombre: "Sofía Ramírez", telefono: "9617654321" };
const lucia = { id_usuario: 8, nombre: "Lucía Hernández", telefono: "9615551234" };
const pedro = { id_usuario: 9, nombre: "Pedro Gómez", telefono: "9618889900" };
const ana = { id_usuario: 10, nombre: "Ana Torres", telefono: "9613332211" };
const daniela = { id_usuario: 11, nombre: "Daniela Ruiz", telefono: "9614445566" };

export const citasAgendaDePrueba: CitaAgenda[] = [
  // Jueves 3 de diciembre: 3 citas y un hueco libre (13:00)
  { id_cita: 21, estado: "confirmada", fecha_creacion: "2026-11-20", bloque: ocupar(1), estilista: camila, servicios: [servicio(1), servicio(2)], cliente: mariana },
  { id_cita: 30, estado: "pendiente", fecha_creacion: "2026-11-26", bloque: ocupar(3), estilista: camila, servicios: [servicio(4)], cliente: sofiaR },
  { id_cita: 31, estado: "confirmada", fecha_creacion: "2026-11-27", bloque: ocupar(4), estilista: camila, servicios: [servicio(5)], cliente: lucia },
  // Viernes 4: una cancelada (su bloque vuelve a quedar libre) y una pendiente
  { id_cita: 32, estado: "cancelada", fecha_creacion: "2026-11-22", bloque: bloquesDePrueba[4], estilista: camila, servicios: [servicio(3)], cliente: pedro },
  { id_cita: 33, estado: "pendiente", fecha_creacion: "2026-11-27", bloque: ocupar(6), estilista: camila, servicios: [servicio(3)], cliente: ana },
  // Viernes 11
  { id_cita: 34, estado: "confirmada", fecha_creacion: "2026-11-24", bloque: ocupar(12), estilista: camila, servicios: [servicio(1), servicio(5)], cliente: daniela },
];

// ---------------------------------------------------------------------
// Agenda general (admin): las cuatro estilistas
// ---------------------------------------------------------------------

export const FECHA_DEMO = "2026-12-03";

export const estilistasGeneral: Estilista[] = [...estilistasDePrueba, sofia, valeria];

export const bloquesGeneral: BloqueDisponibilidad[] = [
  ...bloquesDePrueba,
  reservado(101, 2, FECHA_DEMO, "10:00", "12:00"),
  reservado(102, 3, FECHA_DEMO, "09:00", "11:00"),
  reservado(103, 3, FECHA_DEMO, "11:30", "13:00"),
  { ...reservado(104, 3, FECHA_DEMO, "14:00", "15:30"), estado: "disponible" }, // su cita se canceló
  reservado(105, 4, FECHA_DEMO, "11:00", "14:00"),
  reservado(106, 4, FECHA_DEMO, "15:00", "18:00"),
];

const citaGeneral = (
  id_cita: number,
  idBloque: number,
  estado: EstadoCita,
  idServicio: number,
  nombreCliente: string,
): CitaAgenda => {
  const bloqueCita = bloquesGeneral.find((b) => b.id_disponibilidad === idBloque)!;
  return {
    id_cita,
    estado,
    fecha_creacion: "2026-11-27",
    bloque: bloqueCita,
    estilista: estilistasGeneral.find((e) => e.id_estilista === bloqueCita.id_estilista)!,
    servicios: [servicio(idServicio)],
    cliente: { id_usuario: 100 + id_cita, nombre: nombreCliente, telefono: "9610000000" },
  };
};

export const citasGeneral: CitaAgenda[] = [
  ...citasAgendaDePrueba,
  citaGeneral(101, 101, "completada", 2, "Santiago Arismendi"),
  citaGeneral(102, 102, "confirmada", 3, "Fernanda Landa"),
  citaGeneral(103, 103, "pendiente", 1, "Lucía Ortiz"),
  citaGeneral(104, 104, "cancelada", 6, "Clara Zepeda"),
  citaGeneral(105, 105, "confirmada", 4, "Paola Treviño"),
  citaGeneral(106, 106, "pendiente", 4, "Beatriz Domínguez"),
];