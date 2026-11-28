export type EstadoBloque = "disponible" | "reservado";

export interface BloqueDisponibilidad {
  id_disponibilidad: number;
  id_estilista: number;
  fecha: string; // "2026-11-30"
  hora_inicio: string; // "10:00:00"
  hora_fin: string;
  estado: EstadoBloque;
}
