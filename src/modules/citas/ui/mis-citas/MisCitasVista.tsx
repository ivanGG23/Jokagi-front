"use client";

import { useState } from "react";
import { CircleCheck, X } from "lucide-react";
import { formatearDiaMes } from "@/shared/utils/formato";
import { separarCitas } from "../../reglas";
import type { CitaDetalle } from "../../types";
import { AtencionConcierge } from "./AtencionConcierge";
import { BannerAgendar } from "./BannerAgendar";
import { ConfirmarCancelacion } from "./ConfirmarCancelacion";
import { HistorialReciente } from "./HistorialReciente";
import { ListaHistorial } from "./ListaHistorial";
import { PestanasCitas, type Pestana } from "./PestanasCitas";
import { TarjetaCitaCompacta } from "./TarjetaCitaCompacta";
import { TarjetaProximaCita } from "./TarjetaProximaCita";

interface Props {
  citas: CitaDetalle[];
}

/** Contenido de Mis citas: controla la pestaña activa y la cancelación */
export function MisCitasVista({ citas: citasIniciales }: Props) {
  const [pestana, setPestana] = useState<Pestana>("proximas");
  const [citas, setCitas] = useState(citasIniciales);
  const [cancelando, setCancelando] = useState<number | null>(null); // id_cita con el recuadro abierto
  const [aviso, setAviso] = useState<string | null>(null);

  const { proximas, historial } = separarCitas(citas);
  const [proxima, ...otrasProximas] = proximas;

  const confirmarCancelacion = (cita: CitaDetalle) => {
    // TODO backend: llamar a cancelarCita(cita.id_cita) de modules/citas/api.ts
    //   (PATCH /api/citas/:id/cancelar, que ejecuta cancelar_cita() en la BD)
    setCitas((lista) => lista.map((c) => (c.id_cita === cita.id_cita ? { ...c, estado: "cancelada" } : c)));
    setCancelando(null);
    setAviso(`Tu cita del ${formatearDiaMes(cita.bloque.fecha)} fue cancelada. El horario quedó libre.`);
  };

  /** Recuadro de confirmación, solo para la cita que se está cancelando */
  const confirmacionPara = (cita: CitaDetalle) =>
    cancelando === cita.id_cita && (
      <ConfirmarCancelacion
        cita={cita}
        onMantener={() => setCancelando(null)}
        onConfirmar={() => confirmarCancelacion(cita)}
      />
    );

  return (
    <div>
      <PestanasCitas
        activa={pestana}
        onCambiar={setPestana}
        totalProximas={proximas.length}
        totalHistorial={historial.length}
      />

      {aviso && (
        <p role="status" className="mt-6 flex items-center gap-2 rounded-xl bg-celeste px-4 py-3 text-[15px] text-noche">
          <CircleCheck className="size-5 shrink-0" />
          <span className="flex-1">{aviso}</span>
          <button type="button" onClick={() => setAviso(null)} aria-label="Cerrar aviso" className="rounded-full p-1 hover:bg-white/50">
            <X className="size-4" />
          </button>
        </p>
      )}

      {pestana === "proximas" && (
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
          {/* Columna izquierda */}
          <div className="space-y-8">
            {proxima ? (
              <TarjetaProximaCita cita={proxima} onCancelar={() => setCancelando(proxima.id_cita)}>
                {confirmacionPara(proxima)}
              </TarjetaProximaCita>
            ) : (
              <section className="rounded-3xl bg-superficie p-8 shadow-[0_4px_20px_-8px_rgba(15,42,71,0.12)]">
                <h2 className="text-xl font-semibold text-marino">No tienes citas próximas</h2>
                <p className="mt-2 text-[15px] text-gris">
                  Cuando agendes una cita, aquí verás la fecha, tu estilista y los servicios reservados.
                </p>
              </section>
            )}

            {otrasProximas.length > 0 && (
              <section>
                <h2 className="mb-4 text-lg font-semibold text-marino">También agendadas</h2>
                <div className="space-y-3">
                  {otrasProximas.map((c) => (
                    <TarjetaCitaCompacta key={c.id_cita} cita={c} onCancelar={() => setCancelando(c.id_cita)}>
                      {confirmacionPara(c)}
                    </TarjetaCitaCompacta>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Columna derecha */}
          <div className="space-y-8">
            <HistorialReciente citas={historial} />
            <BannerAgendar tieneCitasProximas={proximas.length > 0} />
            <AtencionConcierge />
          </div>
        </div>
      )}

      {pestana === "historial" && <ListaHistorial citas={historial} />}
    </div>
  );
}
