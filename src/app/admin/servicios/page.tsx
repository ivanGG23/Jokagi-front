"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ErrorApi } from "@/shared/api/cliente";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { actualizarServicio, crearServicio, listarServicios } from "@/modules/servicios/api";
import { filtrarServicios } from "@/modules/servicios/reglas";
import type { DatosServicio, OpcionesImagenServicio, Servicio } from "@/modules/servicios/types";
import { BarraServicios } from "@/modules/servicios/ui/BarraServicios";
import { ModalServicio } from "@/modules/servicios/ui/ModalServicio";
import { ResumenServicios } from "@/modules/servicios/ui/ResumenServicios";
import { TablaServicios } from "@/modules/servicios/ui/TablaServicios";

const mensaje = (e: unknown, defecto: string) => (e instanceof ErrorApi ? e.message : defecto);

export default function PaginaServicios() {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [editando, setEditando] = useState<Servicio | "nuevo" | null>(null);
  const [guardando, setGuardando] = useState(false);
  const [errorGuardado, setErrorGuardado] = useState<string | null>(null);
  const [erroresGuardado, setErroresGuardado] = useState<Record<string, string>>({});
  const envioEnCurso = useRef(false);

  const cargar = useCallback(async () => {
    try {
      setServicios(await listarServicios());
      setErrorCarga(null);
    } catch (e) {
      setErrorCarga(mensaje(e, "No se pudieron cargar los servicios"));
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void cargar();
  }, [cargar]);

  const cerrarModal = useCallback(() => {
    setEditando(null);
    setErrorGuardado(null);
    setErroresGuardado({});
  }, []);

  async function guardar(datos: DatosServicio, opciones: OpcionesImagenServicio) {
    if (!editando || envioEnCurso.current) return;
    envioEnCurso.current = true;
    setGuardando(true);
    setErrorGuardado(null);
    setErroresGuardado({});
    try {
      if (editando === "nuevo") await crearServicio(datos, opciones);
      else await actualizarServicio(editando.id_servicio, datos, opciones);
      cerrarModal();
      await cargar();
    } catch (e) {
      setErrorGuardado(mensaje(e, "No se pudo guardar el servicio"));
      if (e instanceof ErrorApi) setErroresGuardado(e.errores ?? {});
    } finally {
      setGuardando(false);
      envioEnCurso.current = false;
    }
  }

  const visibles = filtrarServicios(servicios, busqueda);

  return (
    <>
      <EncabezadoSeccion
        etiqueta="Administración Jokagi"
        titulo="Catálogo y Gestión de Servicios"
        descripcion="Administra la oferta del salón, los tiempos de atención y los precios."
      />
      <BarraServicios busqueda={busqueda} onBuscar={setBusqueda} onAgregar={() => setEditando("nuevo")} />
      <TablaServicios
        servicios={visibles}
        cargando={cargando}
        error={errorCarga}
        hayBusqueda={busqueda.trim() !== ""}
        onEditar={setEditando}
      />
      {!cargando && !errorCarga && <ResumenServicios servicios={servicios} />}

      <ModalServicio
        abierto={editando !== null}
        servicio={editando === "nuevo" ? null : editando}
        guardando={guardando}
        errorServidor={errorGuardado}
        erroresServidor={erroresGuardado}
        onGuardar={guardar}
        onCerrar={cerrarModal}
      />
    </>
  );
}
