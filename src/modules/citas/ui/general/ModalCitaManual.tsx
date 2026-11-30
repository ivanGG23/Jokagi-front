"use client";
// Formulario para que el admin agende una cita: cliente, servicio, estilista, fecha y hora.
import { useState, type FormEvent } from "react";
import { ErrorApi } from "@/shared/api/cliente";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";
import { Button } from "@/shared/ui/Button";
import { Modal } from "@/shared/ui/Modal";
import { fechaATexto, formatearDuracion, formatearHora, formatearPrecio } from "@/shared/utils/formato";
import { horariosLibres } from "../../reglas";
import type { CitaDetalle, ClienteCita, Estilista } from "../../types";

export interface DatosCitaManual {
  servicio: Servicio;
  estilista: Estilista;
  bloque: BloqueDisponibilidad; // trae la fecha y la hora
  cliente: ClienteCita;
}

interface Props {
  servicios: Servicio[];
  clientes: ClienteCita[];
  estilistas: Estilista[];
  bloques: BloqueDisponibilidad[];
  citas: CitaDetalle[];
  fechaSugerida: string;
  /** Si falla (por ejemplo, el horario ya fue reservado) debe lanzar el error: el modal muestra su mensaje. */
  onGuardar: (datos: DatosCitaManual) => Promise<void>;
  onCerrar: () => void;
}

const campo = "w-full rounded-lg bg-crema px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primario/40 disabled:opacity-60";
const rotulo = "mb-1.5 block text-xs font-semibold";

export function ModalCitaManual({ abierto, ...props }: Props & { abierto: boolean }) {
  return (
    <Modal abierto={abierto} titulo="Nueva cita manual" subtitulo="Agenda general" onCerrar={props.onCerrar}>
      <Formulario {...props} />
    </Modal>
  );
}

// Va aparte para que sus campos se reinicien cada vez que se abre el modal.
function Formulario({ servicios, clientes, estilistas, bloques, citas, fechaSugerida, onGuardar, onCerrar }: Props) {
  const [ahora] = useState(() => {
    const d = new Date();
    return { fecha: fechaATexto(d), momento: fechaATexto(d) + d.toTimeString().slice(0, 8) };
  });
  const [idCliente, setIdCliente] = useState("");
  const [idServicio, setIdServicio] = useState("");
  const [idEstilista, setIdEstilista] = useState("");
  const [fecha, setFecha] = useState(fechaSugerida >= ahora.fecha ? fechaSugerida : "");
  const [idBloque, setIdBloque] = useState("");
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  const cliente = clientes.find((c) => String(c.id_usuario) === idCliente);
  const servicio = servicios.find((s) => String(s.id_servicio) === idServicio);
  const estilista = estilistas.find((e) => String(e.id_estilista) === idEstilista);
  const completos = Boolean(servicio && estilista && fecha);
  const libres =
    servicio && estilista && fecha
      ? horariosLibres(bloques, citas, estilista.id_estilista, fecha, servicio.duracion_minutos, ahora.momento)
      : [];
  // Si cambian los otros campos y el horario ya no sirve, deja de estar elegido.
  const bloque = libres.find((b) => String(b.id_disponibilidad) === idBloque);

  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    if (!cliente || !servicio || !estilista || !fecha || !bloque) {
      setError("Completa cliente, servicio, estilista, fecha y hora.");
      return;
    }
    setGuardando(true);
    setError("");
    try {
      await onGuardar({ servicio, estilista, bloque, cliente });
    } catch (e) {
      setError(e instanceof ErrorApi ? e.message : "No se pudo agendar la cita. Inténtalo de nuevo.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form onSubmit={guardar} noValidate className="space-y-4">
      <label className="block">
        <span className={rotulo}>Cliente</span>
        <select value={idCliente} onChange={(e) => setIdCliente(e.target.value)} className={campo}>
          <option value="">Selecciona un cliente</option>
          {clientes.map((c) => (
            <option key={c.id_usuario} value={c.id_usuario}>{c.nombre}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className={rotulo}>Servicio</span>
        <select value={idServicio} onChange={(e) => setIdServicio(e.target.value)} className={campo}>
          <option value="">Selecciona un servicio</option>
          {servicios.map((s) => (
            <option key={s.id_servicio} value={s.id_servicio}>
              {s.nombre_servicio} ({formatearDuracion(s.duracion_minutos)} · {formatearPrecio(s.precio)})
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className={rotulo}>Estilista</span>
        <select value={idEstilista} onChange={(e) => setIdEstilista(e.target.value)} className={campo}>
          <option value="">Selecciona un estilista</option>
          {estilistas.map((es) => (
            <option key={es.id_estilista} value={es.id_estilista}>{es.nombre}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className={rotulo}>Fecha</span>
        <input type="date" value={fecha} min={ahora.fecha} onChange={(e) => setFecha(e.target.value)} className={campo} />
      </label>

      <label className="block">
        <span className={rotulo}>Hora</span>
        <select value={bloque ? idBloque : ""} onChange={(e) => setIdBloque(e.target.value)} disabled={libres.length === 0} className={campo}>
          <option value="">{completos ? "Selecciona un horario" : "Primero elige servicio, estilista y fecha"}</option>
          {libres.map((b) => (
            <option key={b.id_disponibilidad} value={b.id_disponibilidad}>
              {formatearHora(b.hora_inicio)} - {formatearHora(b.hora_fin)}
            </option>
          ))}
        </select>
      </label>

      {completos && libres.length === 0 && (
        <p className="text-xs text-peligro">No hay horarios libres para ese servicio con esa estilista en esa fecha.</p>
      )}
      {error && <p role="alert" className="text-xs text-peligro">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        <Button variante="suave" onClick={onCerrar}>Cancelar</Button>
        <Button type="submit" variante="oscuro" disabled={guardando}>{guardando ? "Agendando..." : "Agendar cita"}</Button>
      </div>
    </form>
  );
}