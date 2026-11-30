"use client";
// Confirmación para que el administrador cancele una cita desde la agenda general.
import { useState } from "react";
import { ErrorApi } from "@/shared/api/cliente";
import { Button } from "@/shared/ui/Button";
import { Modal } from "@/shared/ui/Modal";
import { formatearDiaMes, formatearHora } from "@/shared/utils/formato";
import type { CitaAgenda } from "../../types";

interface Props {
  cita: CitaAgenda | null; // null = cerrado
  onConfirmar: (cita: CitaAgenda) => Promise<void>;
  onCerrar: () => void;
}

export function ModalCancelarCita({ cita, onConfirmar, onCerrar }: Props) {
  return (
    <Modal abierto={cita !== null} titulo="Cancelar cita" subtitulo="Agenda general" onCerrar={onCerrar}>
      {cita && <Contenido key={cita.id_cita} cita={cita} onConfirmar={onConfirmar} onCerrar={onCerrar} />}
    </Modal>
  );
}

// Va aparte para que el error y el estado "cancelando" se reinicien con cada cita.
function Contenido({ cita, onConfirmar, onCerrar }: Omit<Props, "cita"> & { cita: CitaAgenda }) {
  const [cancelando, setCancelando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirmar() {
    setCancelando(true);
    setError(null);
    try {
      await onConfirmar(cita);
      onCerrar();
    } catch (e) {
      setError(e instanceof ErrorApi ? e.message : "No se pudo cancelar la cita. Inténtalo de nuevo.");
    } finally {
      setCancelando(false);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm">
        ¿Cancelar la cita de <strong>{cita.cliente.nombre}</strong> con {cita.estilista.nombre} el{" "}
        {formatearDiaMes(cita.bloque.fecha)} a las {formatearHora(cita.bloque.hora_inicio)}?
      </p>
      <p className="text-sm text-gris">El horario quedará libre para otros clientes.</p>
      {error && (
        <p role="alert" className="rounded-lg bg-peligro/10 px-3 py-2 text-sm text-peligro">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <Button variante="suave" onClick={onCerrar}>
          Mantener cita
        </Button>
        <Button variante="peligro" onClick={confirmar} disabled={cancelando}>
          {cancelando ? "Cancelando..." : "Sí, cancelar cita"}
        </Button>
      </div>
    </div>
  );
}