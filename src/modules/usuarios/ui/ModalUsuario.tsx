"use client";

import { ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import { Select } from "@/shared/ui/Select";
import { ROLES, soloDigitos, validarUsuario, type ErroresUsuario } from "../reglas";
import type { DatosUsuario, Rol, Usuario } from "../types";

export type ModoUsuario = "crear" | "editar" | "consultar";

interface Props {
  abierto: boolean;
  modo: ModoUsuario;
  usuario: Usuario | null; // null al crear
  guardando: boolean;
  errorServidor: string | null;
  onGuardar: (datos: DatosUsuario) => void;
  onCerrar: () => void;
}

const TITULOS: Record<ModoUsuario, string> = {
  crear: "Nuevo usuario",
  editar: "Editar usuario",
  consultar: "Consultar usuario",
};

export function ModalUsuario({ abierto, modo, usuario, ...resto }: Props) {
  return (
    <Modal
      abierto={abierto}
      titulo={usuario ? `${TITULOS[modo]}: ${usuario.nombre}` : TITULOS[modo]}
      subtitulo={modo === "crear" ? "Alta de cuenta" : "Registro activo"}
      onCerrar={resto.onCerrar}
    >
      <Formulario key={`${modo}-${usuario?.id_usuario ?? "nuevo"}`} modo={modo} usuario={usuario} {...resto} />
    </Modal>
  );
}

function Formulario({
  modo,
  usuario,
  guardando,
  errorServidor,
  onGuardar,
  onCerrar,
}: Omit<Props, "abierto">) {
  const [nombre, setNombre] = useState(usuario?.nombre ?? "");
  const [correo, setCorreo] = useState(usuario?.correo ?? "");
  const [telefono, setTelefono] = useState(usuario?.telefono ?? "");
  const [rol, setRol] = useState<Rol>(usuario?.rol ?? "estilista");
  const [especialidad, setEspecialidad] = useState(usuario?.especialidad ?? "");
  const [password, setPassword] = useState("");
  const [errores, setErrores] = useState<ErroresUsuario>({});

  const soloLectura = modo === "consultar";
  const esNuevo = modo === "crear";

  function alEnviar(e: FormEvent) {
    e.preventDefault();
    const encontrados = validarUsuario({ nombre, correo, telefono, rol, especialidad, password, esNuevo });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    onGuardar({
      nombre: nombre.trim(),
      correo: correo.trim(),
      telefono: soloDigitos(telefono),
      rol,
      especialidad: rol === "estilista" ? especialidad.trim() : null,
      ...(esNuevo ? { password } : {}),
    });
  }

  return (
    <form onSubmit={alEnviar} noValidate className="space-y-4">
      <Input
        etiqueta="Nombre completo"
        name="nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        disabled={soloLectura}
        error={errores.nombre}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          etiqueta="Correo electrónico"
          name="correo"
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          disabled={soloLectura}
          error={errores.correo}
        />
        <Input
          etiqueta="Teléfono (10 dígitos)"
          name="telefono"
          inputMode="tel"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          disabled={soloLectura}
          error={errores.telefono}
        />
      </div>
      <Select
        etiqueta="Rol del sistema"
        name="rol"
        value={rol}
        onChange={(e) => setRol(e.target.value as Rol)}
        disabled={!esNuevo}
        opciones={ROLES.map((r) => ({ valor: r.valor, texto: r.texto }))}
      />
      {rol === "estilista" && (
        <Input
          etiqueta="Especialidad técnica"
          name="especialidad"
          value={especialidad}
          onChange={(e) => setEspecialidad(e.target.value)}
          disabled={soloLectura}
          error={errores.especialidad}
        />
      )}
      {esNuevo && (
        <Input
          etiqueta="Contraseña temporal"
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errores.password}
        />
      )}

      <p className="flex items-start gap-2 rounded-lg bg-crema px-3 py-2 text-xs text-marino/80">
        <ShieldCheck size={14} className="mt-0.5 shrink-0 text-primario" />
        Las credenciales de acceso se gestionan de forma cifrada. No se exponen contraseñas.
      </p>

      {errorServidor && (
        <p role="alert" className="rounded-lg bg-peligro/10 px-3 py-2 text-sm text-peligro">
          {errorServidor}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <Button variante="suave" onClick={onCerrar}>
          Cerrar
        </Button>
        {!soloLectura && (
          <Button type="submit" disabled={guardando}>
            {guardando ? "Guardando..." : esNuevo ? "Crear usuario" : "Actualizar usuario"}
          </Button>
        )}
      </div>
    </form>
  );
}