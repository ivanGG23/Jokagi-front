"use client";
// Formulario para crear varios bloques a la vez.
// Muestra en vivo cuántos bloques se van a crear antes de guardar.
import { useState, type ReactNode } from "react";
import { CalendarPlus } from "lucide-react";
import type { BloqueDisponibilidad } from "../types";
import {
  generarBloques,
  MAXIMO_BLOQUES,
  separarTraslapes,
  validarGenerador,
  type BloqueNuevo,
  type DatosGenerador,
} from "../reglas";
import { Button } from "@/shared/ui/Button";
import { fechaATexto } from "@/shared/utils/formato";

// Lunes primero; el número es el de Date.getDay() (0 = domingo)
const DIAS_SEMANA = [
  { valor: 1, texto: "L", nombre: "Lunes" },
  { valor: 2, texto: "M", nombre: "Martes" },
  { valor: 3, texto: "Mi", nombre: "Miércoles" },
  { valor: 4, texto: "J", nombre: "Jueves" },
  { valor: 5, texto: "V", nombre: "Viernes" },
  { valor: 6, texto: "S", nombre: "Sábado" },
  { valor: 0, texto: "D", nombre: "Domingo" },
];

const DURACIONES = [
  { valor: 60, texto: "1 hora" },
  { valor: 90, texto: "1h 30m" },
  { valor: 120, texto: "2 horas" },
  { valor: 180, texto: "3 horas" },
  { valor: 0, texto: "Todo el horario (1 bloque)" },
];

const claseCampo =
  "h-11 w-full rounded-lg bg-crema px-3 text-sm text-marino outline-none focus:ring-2 focus:ring-primario/40";

interface Props {
  existentes: BloqueDisponibilidad[];
  onCrear: (nuevos: BloqueNuevo[]) => void;
}

export function CrearHorarios({ existentes, onCrear }: Props) {
  const [hoy] = useState(() => fechaATexto(new Date()));
  const [datos, setDatos] = useState<DatosGenerador>(() => {
    const enDosSemanas = new Date();
    enDosSemanas.setDate(enDosSemanas.getDate() + 13);
    return {
      desde: hoy,
      hasta: fechaATexto(enDosSemanas),
      dias: [1, 2, 3, 4, 5],
      horaInicio: "09:00",
      horaFin: "14:00",
      duracion: 60,
    };
  });

  const cambiar = <K extends keyof DatosGenerador>(campo: K, valor: DatosGenerador[K]) =>
    setDatos((d) => ({ ...d, [campo]: valor }));

  const alternarDia = (valor: number) =>
    cambiar("dias", datos.dias.includes(valor) ? datos.dias.filter((d) => d !== valor) : [...datos.dias, valor]);

  // Vista previa: se recalcula con cada cambio del formulario
  const error = validarGenerador(datos, hoy);
  const { validos, omitidos } = error ? { validos: [], omitidos: 0 } : separarTraslapes(generarBloques(datos), existentes);
  const demasiados = validos.length > MAXIMO_BLOQUES;
  const sePuedeCrear = !error && !demasiados && validos.length > 0;

  return (
    <section className="mb-8 rounded-2xl bg-superficie p-6 shadow-[0_1px_8px_rgba(15,42,71,0.06)]">
      <h2 className="mb-1 flex items-center gap-2 text-lg font-bold text-marino">
        <CalendarPlus className="size-5 text-primario" /> Crear horarios
      </h2>
      <p className="mb-5 text-sm text-gris">
        Elige un rango de fechas, los días que trabajas y tu horario. Se crean los bloques de todos esos días.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Campo etiqueta="Desde">
          <input type="date" min={hoy} value={datos.desde} onChange={(e) => cambiar("desde", e.target.value)} className={claseCampo} />
        </Campo>
        <Campo etiqueta="Hasta">
          <input type="date" min={datos.desde} value={datos.hasta} onChange={(e) => cambiar("hasta", e.target.value)} className={claseCampo} />
        </Campo>
        <Campo etiqueta="Hora de inicio">
          <input type="time" step={1800} value={datos.horaInicio} onChange={(e) => cambiar("horaInicio", e.target.value)} className={claseCampo} />
        </Campo>
        <Campo etiqueta="Hora de fin">
          <input type="time" step={1800} value={datos.horaFin} onChange={(e) => cambiar("horaFin", e.target.value)} className={claseCampo} />
        </Campo>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto]">
        <fieldset>
          <legend className="mb-1.5 text-xs font-semibold text-marino">Días que trabajas</legend>
          <div className="flex flex-wrap gap-2">
            {DIAS_SEMANA.map((d) => {
              const activo = datos.dias.includes(d.valor);
              return (
                <button
                  key={d.valor}
                  type="button"
                  aria-pressed={activo}
                  aria-label={d.nombre}
                  onClick={() => alternarDia(d.valor)}
                  className={`size-11 rounded-full text-sm font-semibold transition ${
                    activo ? "bg-primario text-white" : "bg-crema text-marino hover:bg-celeste"
                  }`}
                >
                  {d.texto}
                </button>
              );
            })}
          </div>
        </fieldset>
        <Campo etiqueta="Duración de cada bloque">
          <select value={datos.duracion} onChange={(e) => cambiar("duracion", Number(e.target.value))} className={`${claseCampo} lg:w-60`}>
            {DURACIONES.map((d) => (
              <option key={d.valor} value={d.valor}>
                {d.texto}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      {/* Vista previa y botón */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-crema-clara p-4">
        <div className="text-sm">
          {error ? (
            <p className="font-semibold text-peligro">{error}</p>
          ) : demasiados ? (
            <p className="font-semibold text-peligro">
              Serían {validos.length} bloques; el máximo es {MAXIMO_BLOQUES}. Acorta el rango de fechas.
            </p>
          ) : (
            <>
              <p className="font-semibold text-marino">
                Se crearán {validos.length} {validos.length === 1 ? "bloque" : "bloques"}
              </p>
              {omitidos > 0 && (
                <p className="text-gris">
                  {omitidos} se omiten porque chocan con horarios que ya tienes.
                </p>
              )}
            </>
          )}
        </div>
        <Button forma="pildora" disabled={!sePuedeCrear} onClick={() => onCrear(validos)}>
          Crear bloques
        </Button>
      </div>
    </section>
  );
}

function Campo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-marino">{etiqueta}</span>
      {children}
    </label>
  );
}
