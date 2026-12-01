"use client";
// Datos de la cuenta del cliente con sesión (solo lectura por ahora).
import Link from "next/link";
import { Mail, Phone, UserRound } from "lucide-react";
import { useUsuarioSesion } from "../useUsuarioSesion";

export function MiPerfil() {
  const usuario = useUsuarioSesion();

  if (!usuario) {
    return (
      <p role="alert" className="rounded-2xl bg-crema-clara p-8 text-center text-sm text-gris">
        Para ver tu perfil necesitas iniciar sesión.{" "}
        <Link href="/login" className="font-semibold text-primario underline">
          Iniciar sesión
        </Link>
      </p>
    );
  }

  const datos = [
    { icono: <UserRound className="size-4" />, etiqueta: "Nombre", valor: usuario.nombre },
    { icono: <Mail className="size-4" />, etiqueta: "Correo", valor: usuario.correo },
    { icono: <Phone className="size-4" />, etiqueta: "Teléfono", valor: usuario.telefono },
  ];

  return (
    <section className="max-w-xl rounded-3xl bg-superficie p-8 shadow-[0_4px_20px_-8px_rgba(15,42,71,0.12)]">
      <div className="flex items-center gap-4">
        <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-marino text-xl font-bold text-white">
          {usuario.iniciales}
        </span>
        <div>
          <p className="text-xl font-semibold text-marino">{usuario.nombre}</p>
          <p className="text-sm text-gris">Cliente JOKAGI</p>
        </div>
      </div>

      <dl className="mt-8 space-y-4">
        {datos.map((d) => (
          <div key={d.etiqueta} className="flex items-center gap-3 rounded-xl bg-crema-clara px-4 py-3">
            <span className="text-primario">{d.icono}</span>
            <dt className="w-20 text-sm text-gris">{d.etiqueta}</dt>
            <dd className="min-w-0 truncate font-medium text-marino">{d.valor || "—"}</dd>
          </div>
        ))}
      </dl>

      {/* TODO backend: cuando exista PUT /api/usuarios/me, permitir editar nombre y teléfono */}
      <p className="mt-6 text-sm text-gris">Si necesitas cambiar tus datos, escríbenos y lo actualizamos por ti.</p>
    </section>
  );
}
