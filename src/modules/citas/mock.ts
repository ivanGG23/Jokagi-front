// =====================================================================
//  DATOS DE PRUEBA (temporal)
//  Sirven para construir las pantallas sin depender del backend. Cuando
//  exista la API, las páginas usarán modules/citas/api.ts y este archivo
//  se borra.
// =====================================================================
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";
import type { CitaDetalle, Estilista } from "./types";

export const serviciosDePrueba: Servicio[] = [
  { id_servicio: 1, nombre_servicio: "Corte dama diseño & estilizado", duracion_minutos: 45, precio: 550, activo: true },
  { id_servicio: 2, nombre_servicio: "Aplicación de tinte & baño gloss", duracion_minutos: 120, precio: 1000, activo: true },
  { id_servicio: 3, nombre_servicio: "Tratamiento hidratación profunda", duracion_minutos: 60, precio: 780, activo: true },
  { id_servicio: 4, nombre_servicio: "Manicure rusa", duracion_minutos: 90, precio: 1200, activo: true },
  { id_servicio: 5, nombre_servicio: "Perfilado de cejas & diseño", duracion_minutos: 30, precio: 490, activo: true },
  { id_servicio: 6, nombre_servicio: "Peinado de evento", duracion_minutos: 60, precio: 650, activo: true },
];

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
