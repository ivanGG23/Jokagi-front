"use client";
// Agenda general del administrador. Es una página de cliente porque el token de sesión
// vive en el navegador (localStorage) y el servidor de Next no puede leerlo.
import { Store, UserRound } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { agendarCitaAdmin, cancelarCitaGeneral, cargarAgendaGeneral, type DatosAgendaGeneral } from "@/modules/citas/api";
import type { CitaAgenda, ClienteCita } from "@/modules/citas/types";
import { AgendaGeneral } from "@/modules/citas/ui/general/AgendaGeneral";
import type { DatosCitaManual } from "@/modules/citas/ui/general/ModalCitaManual";
import { listarServiciosActivos } from "@/modules/servicios/api";
import type { Servicio } from "@/modules/servicios/types";
import { listarUsuarios } from "@/modules/usuarios/api";
import { ErrorApi } from "@/shared/api/cliente";
import { DIRECCION_JOKAGI } from "@/shared/utils/contacto";

interface Datos extends DatosAgendaGeneral {
  servicios: Servicio[];
  clientes: ClienteCita[];
}

function mensajeDeError(e: unknown): string {
  if (e instanceof ErrorApi && (e.status === 401 || e.status === 403)) {
    return "Inicia sesión como administrador para ver la agenda.";
  }
  return e instanceof ErrorApi ? e.message : "No se pudo cargar la agenda. Recarga la página.";
}

/** Para el selector de "Nueva cita manual": solo las cuentas con rol cliente. */
async function listarClientes(): Promise<ClienteCita[]> {
  const usuarios = await listarUsuarios();
  return usuarios
    .filter((u) => u.rol === "cliente")
    .map(({ id_usuario, nombre, telefono }) => ({ id_usuario, nombre, telefono }));
}

export default function PaginaAgendaGeneral() {
  const [datos, setDatos] = useState<Datos | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vigente = true;
    Promise.all([cargarAgendaGeneral(), listarServiciosActivos(), listarClientes()])
      .then(([agenda, servicios, clientes]) => vigente && setDatos({ ...agenda, servicios, clientes }))
      .catch((e) => vigente && setError(mensajeDeError(e)));
    return () => {
      vigente = false;
    };
  }, []);

  /** Vuelve a pedir estilistas, bloques y citas; conserva el día que se está viendo. */
  const recargar = useCallback(async () => {
    const agenda = await cargarAgendaGeneral();
    setDatos((actual) => actual && { ...actual, ...agenda, fechaInicial: actual.fechaInicial });
  }, []);

  // Después de cada cambio (incluso si falló, por ejemplo un horario ya reservado) se recarga la agenda.
  async function agendar(datosCita: DatosCitaManual) {
    try {
      await agendarCitaAdmin(datosCita);
    } finally {
      await recargar().catch(() => undefined);
    }
  }

  async function cancelar(cita: CitaAgenda) {
    try {
      await cancelarCitaGeneral(cita.id_cita);
    } finally {
      await recargar().catch(() => undefined);
    }
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4 text-sm">
        <p className="flex items-center gap-2 font-medium">
          <Store size={16} /> {DIRECCION_JOKAGI}
        </p>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-celeste px-3 py-1 text-[11px] font-bold uppercase">Modo operativo</span>
          <span className="flex size-8 items-center justify-center rounded-full bg-marino text-white">
            <UserRound size={16} />
          </span>
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-2xl bg-crema p-6 text-sm">
          {error}
        </p>
      )}
      {!error && !datos && <p className="rounded-2xl bg-crema p-6 text-sm text-gris">Cargando agenda...</p>}
      {datos && (
        <AgendaGeneral
          estilistas={datos.estilistas}
          bloques={datos.bloques}
          citas={datos.citas}
          servicios={datos.servicios}
          clientes={datos.clientes}
          fechaInicial={datos.fechaInicial}
          onAgendar={agendar}
          onCancelar={cancelar}
        />
      )}
    </>
  );
}
