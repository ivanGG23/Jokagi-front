"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, X } from "lucide-react";
import { ErrorApi } from "@/shared/api/cliente";
import { formatearDiaMes } from "@/shared/utils/formato";
import { cancelarCita, listarMisCitas } from "../../api";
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

interface Aviso {
  texto: string;
  tipo: "ok" | "error";
}

/** Contenido de Mis citas: carga las citas del cliente, controla la pestaña activa y la cancelación */
export function MisCitasVista() {
  const [pestana, setPestana] = useState<Pestana>("proximas");
  const [citas, setCitas] = useState<CitaDetalle[]>([]);
  const [carga, setCarga] = useState<"cargando" | "lista" | "sin-sesion" | "error">("cargando");
  const [cancelando, setCancelando] = useState<number | null>(null); // id_cita con el recuadro abierto
  const [aviso, setAviso] = useState<Aviso | null>(null);

  // Al abrir la página se piden las citas al backend (el token está en el navegador)
  useEffect(() => {
    let vigente = true;
    listarMisCitas()
      .then((lista) => {
        if (!vigente) return;
        setCitas(lista);
        setCarga("lista");
      })
      .catch((e) => {
        if (vigente) setCarga(e instanceof ErrorApi && (e.status === 401 || e.status === 403) ? "sin-sesion" : "error");
      });
    return () => {
      vigente = false;
    };
  }, []);

  const { proximas, historial } = separarCitas(citas);
  const [proxima, ...otrasProximas] = proximas;

  const confirmarCancelacion = async (cita: CitaDetalle) => {
    try {
      await cancelarCita(cita.id_cita); // PATCH /api/citas/:id -> cancelar_cita() en la BD
      setCitas((lista) => lista.map((c) => (c.id_cita === cita.id_cita ? { ...c, estado: "cancelada" } : c)));
      setAviso({ tipo: "ok", texto: `Tu cita del ${formatearDiaMes(cita.bloque.fecha)} fue cancelada. El horario quedó libre.` });
    } catch (e) {
      setAviso({ tipo: "error", texto: e instanceof ErrorApi ? e.message : "No pudimos cancelar tu cita. Inténtalo de nuevo." });
    } finally {
      setCancelando(null);
    }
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

  if (carga === "cargando") {
    return <p className="rounded-2xl bg-crema-clara p-8 text-center text-sm text-gris">Cargando tus citas…</p>;
  }
  if (carga === "sin-sesion") {
    return (
      <p role="alert" className="rounded-2xl bg-crema-clara p-8 text-center text-sm text-gris">
        Para ver tus citas necesitas iniciar sesión.{" "}
        <Link href="/login" className="font-semibold text-primario underline">
          Iniciar sesión
        </Link>
      </p>
    );
  }
  if (carga === "error") {
    return (
      <p role="alert" className="rounded-2xl bg-peligro-suave p-8 text-center text-sm font-semibold text-peligro-texto">
        No pudimos cargar tus citas. Recarga la página en unos minutos.
      </p>
    );
  }

  return (
    <div>
      <PestanasCitas
        activa={pestana}
        onCambiar={setPestana}
        totalProximas={proximas.length}
        totalHistorial={historial.length}
      />

      {aviso && (
        <p
          role={aviso.tipo === "error" ? "alert" : "status"}
          className={`mt-6 flex items-center gap-2 rounded-xl px-4 py-3 text-[15px] ${
            aviso.tipo === "error" ? "bg-peligro-suave text-peligro-texto" : "bg-celeste text-noche"
          }`}
        >
          {aviso.tipo === "error" ? <CircleAlert className="size-5 shrink-0" /> : <CircleCheck className="size-5 shrink-0" />}
          <span className="flex-1">{aviso.texto}</span>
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
