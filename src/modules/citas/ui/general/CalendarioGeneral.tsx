import { Lock } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { Avatar } from "@/shared/ui/Avatar";
import { formatearHora, horaAMinutos, minutosEntre } from "@/shared/utils/formato";
import { agendaDelDia } from "../../reglas";
import type { CitaAgenda, Estilista } from "../../types";
import { TarjetaCitaGeneral } from "./TarjetaCitaGeneral";

const ALTO_HORA = 132; // px

interface Props {
  estilistas: Estilista[]; // una columna por estilista
  bloques: BloqueDisponibilidad[]; // solo los del día
  citas: CitaAgenda[]; // solo las del día
  fecha: string;
  mostrarLibres: boolean;
  onCancelar?: (cita: CitaAgenda) => void;
}

export function CalendarioGeneral({ estilistas, bloques, citas, fecha, mostrarLibres, onCancelar }: Props) {
  const primera = Math.floor(Math.min(...bloques.map((b) => horaAMinutos(b.hora_inicio))) / 60);
  const ultima = Math.ceil(Math.max(...bloques.map((b) => horaAMinutos(b.hora_fin))) / 60);
  const horas = Array.from({ length: ultima - primera }, (_, i) => primera + i);

  const posicion = (inicio: string, fin: string) => ({
    top: ((horaAMinutos(inicio) - primera * 60) / 60) * ALTO_HORA + 3,
    height: (minutosEntre(inicio, fin) / 60) * ALTO_HORA - 6,
  });

  const columnas = { gridTemplateColumns: `4rem repeat(${estilistas.length}, minmax(11rem, 1fr))` };

  return (
    <div className="max-h-[75vh] overflow-auto rounded-2xl bg-superficie shadow-sm">
      <div className="min-w-max">
        <div className="sticky top-0 z-20 grid border-b border-borde bg-crema" style={columnas}>
          <div className="sticky left-0 bg-crema p-3 text-[11px] font-bold uppercase">Hora</div>
          {estilistas.map((e) => (
            <div key={e.id_estilista} className="flex items-center gap-2 p-2.5">
              <Avatar nombre={e.nombre} foto={e.foto} tamano={32} />
              <p className="truncate text-sm font-bold">{e.nombre}</p>
            </div>
          ))}
        </div>

        <div className="grid" style={columnas}>
          <div className="sticky left-0 z-10 bg-crema-clara">
            {horas.map((h) => (
              <div key={h} className="pt-2 text-center font-mono text-[11px] text-gris" style={{ height: ALTO_HORA }}>
                {String(h).padStart(2, "0")}:00
              </div>
            ))}
          </div>

          {estilistas.map((e) => {
            const propios = bloques.filter((b) => b.id_estilista === e.id_estilista);
            const suyas = citas.filter((c) => c.estilista.id_estilista === e.id_estilista);
            const { renglones, canceladas } = agendaDelDia(propios, suyas, fecha);
            const entrada = renglones[0]?.bloque.hora_inicio;

            return (
              <div key={e.id_estilista} className="relative border-l border-borde" style={{ height: horas.length * ALTO_HORA }}>
                {!entrada && <p className="p-3 text-center text-xs text-gris">Sin horarios este día</p>}

                {entrada && horaAMinutos(entrada) > primera * 60 && (
                  <div className="absolute inset-x-1.5" style={posicion(`${primera}:00`, entrada)}>
                    <p className="flex h-full items-center justify-center gap-1.5 rounded-xl bg-crema-clara text-xs font-semibold text-gris">
                      <Lock size={13} /> Inicio turno {formatearHora(entrada)}
                    </p>
                  </div>
                )}

                {renglones.map((r) => {
                  // En un bloque libre puede haber una cita cancelada: se muestra esa.
                  const cita = r.tipo === "cita" ? r.cita : canceladas.find((c) => c.bloque.id_disponibilidad === r.bloque.id_disponibilidad);
                  if (!cita && !mostrarLibres) return null;

                  return (
                    <div key={r.bloque.id_disponibilidad} className="absolute inset-x-1.5" style={posicion(r.bloque.hora_inicio, r.bloque.hora_fin)}>
                      {cita ? (
                        <TarjetaCitaGeneral cita={cita} onCancelar={onCancelar} />
                      ) : (
                        <p className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-borde text-xs font-semibold text-gris">
                          Disponible
                          <span className="font-mono font-normal">
                            {formatearHora(r.bloque.hora_inicio)}-{formatearHora(r.bloque.hora_fin)}
                          </span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}