"use client";

import { Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ErrorApi } from "@/shared/api/cliente";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { actualizarUsuario, crearUsuario, listarUsuarios } from "@/modules/usuarios/api";
import { contarPorRol, filtrarUsuarios, paginar, totalPaginas, type FiltroRol } from "@/modules/usuarios/reglas";
import type { DatosUsuario, Usuario } from "@/modules/usuarios/types";
import { BarraUsuarios } from "@/modules/usuarios/ui/BarraUsuarios";
import { ModalUsuario, type ModoUsuario } from "@/modules/usuarios/ui/ModalUsuario";
import { TablaUsuarios } from "@/modules/usuarios/ui/TablaUsuarios";

const mensaje = (e: unknown, defecto: string) => (e instanceof ErrorApi ? e.message : defecto);

interface Abierto {
  modo: ModoUsuario;
  usuario: Usuario | null;
}

export default function PaginaUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<FiltroRol>("todos");
  const [pagina, setPagina] = useState(1);
  const [abierto, setAbierto] = useState<Abierto | null>(null);
  const [guardando, setGuardando] = useState(false);
  const [errorGuardado, setErrorGuardado] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    try {
      setUsuarios(await listarUsuarios());
      setErrorCarga(null);
    } catch (e) {
      setErrorCarga(mensaje(e, "No se pudieron cargar los usuarios"));
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void cargar();
  }, [cargar]);

  const cerrarModal = useCallback(() => {
    setAbierto(null);
    setErrorGuardado(null);
  }, []);

  async function guardar(datos: DatosUsuario) {
    if (!abierto) return;
    setGuardando(true);
    setErrorGuardado(null);
    try {
      if (abierto.modo === "crear") await crearUsuario(datos);
      else if (abierto.usuario) await actualizarUsuario(abierto.usuario.id_usuario, datos);
      cerrarModal();
      await cargar();
    } catch (e) {
      setErrorGuardado(mensaje(e, "No se pudo guardar el usuario"));
    } finally {
      setGuardando(false);
    }
  }

  const filtrados = filtrarUsuarios(usuarios, busqueda, filtro);
  const paginas = totalPaginas(filtrados.length);
  const paginaActual = Math.min(pagina, paginas);

  return (
    <>
      <EncabezadoSeccion
        etiqueta="Módulo central de administración"
        titulo="Gestión de Usuarios"
        descripcion="Consulta y administra clientes, estilistas y administradores del sistema."
      >
        <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-celeste text-primario">
            <Users size={16} />
          </span>
          <div>
            <p className="text-lg font-extrabold leading-none">{usuarios.length}</p>
            <p className="text-[10px] font-bold uppercase text-marino/60">Usuarios totales</p>
          </div>
        </div>
      </EncabezadoSeccion>

      <BarraUsuarios
        busqueda={busqueda}
        filtro={filtro}
        conteos={contarPorRol(usuarios)}
        onBuscar={(t) => {
          setBusqueda(t);
          setPagina(1);
        }}
        onFiltrar={(f) => {
          setFiltro(f);
          setPagina(1);
        }}
        onNuevo={() => setAbierto({ modo: "crear", usuario: null })}
      />
      <TablaUsuarios
        usuarios={paginar(filtrados, paginaActual)}
        total={filtrados.length}
        totalGeneral={usuarios.length}
        pagina={paginaActual}
        paginas={paginas}
        cargando={cargando}
        error={errorCarga}
        onCambiarPagina={setPagina}
        onConsultar={(u) => setAbierto({ modo: "consultar", usuario: u })}
        onEditar={(u) => setAbierto({ modo: "editar", usuario: u })}
      />

      <ModalUsuario
        abierto={abierto !== null}
        modo={abierto?.modo ?? "crear"}
        usuario={abierto?.usuario ?? null}
        guardando={guardando}
        errorServidor={errorGuardado}
        onGuardar={guardar}
        onCerrar={cerrarModal}
      />
    </>
  );
}