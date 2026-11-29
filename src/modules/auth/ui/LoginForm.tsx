"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { PasswordInput } from "@/shared/ui/PasswordInput";
import { validarLogin, type DatosLogin, type ErroresLogin } from "../reglas";

export function LoginForm() {
  const [datos, setDatos] = useState<DatosLogin>({ correo: "", password: "" });
  const [errores, setErrores] = useState<ErroresLogin>({});
  const [aviso, setAviso] = useState<string | null>(null);

  function cambiar(campo: keyof DatosLogin, valor: string) {
    setDatos((actual) => ({ ...actual, [campo]: valor }));
    setErrores((actual) => ({ ...actual, [campo]: undefined }));
    setAviso(null);
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const encontrados = validarLogin(datos);
    setErrores(encontrados);
    setAviso(null);
    const primero = Object.keys(encontrados)[0];
    if (primero) {
      evento.currentTarget.querySelector<HTMLInputElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    // Etapa de frontend: no autentica, almacena credenciales ni crea una sesión ficticia.
    setAviso("Esta es una demostración. El inicio de sesión se habilitará al conectar el backend; todavía no has iniciado sesión.");
  }

  return (
    <>
      <form onSubmit={enviar} noValidate className="mt-6 space-y-4">
        <div className="relative">
          <Mail size={16} aria-hidden className="pointer-events-none absolute top-[34px] left-3 text-gris" />
          <Input etiqueta="Correo electrónico" name="correo" type="email" autoComplete="username" aria-required="true" estiloRegistro
            className="[&_input]:pl-6" placeholder="ej: sofia.mendoza@correo.com" maxLength={254}
            value={datos.correo} onChange={(e) => cambiar("correo", e.target.value)} error={errores.correo} />
        </div>
        <div className="relative">
          <LockKeyhole size={16} aria-hidden className="pointer-events-none absolute top-[34px] left-3 text-gris" />
          <PasswordInput etiqueta="Contraseña" name="password" autoComplete="current-password" aria-required="true" estiloRegistro
            className="[&_input]:pl-6" placeholder="··············"
            detalleEtiqueta={<button type="button" className="rounded text-[11px] font-medium text-primario hover:underline focus-visible:outline-2 focus-visible:outline-primario"
              onClick={() => setAviso("La recuperación de contraseña todavía no está disponible. Se habilitará al implementar el backend.")}>¿Olvidaste tu contraseña?</button>}
            value={datos.password} onChange={(e) => cambiar("password", e.target.value)} error={errores.password} />
        </div>
        {Object.values(errores).some(Boolean) && <p role="alert" className="text-xs text-peligro">Revisa los campos señalados para continuar.</p>}
        {aviso && <p role="status" className="rounded-lg bg-celeste p-3 text-xs leading-relaxed text-marino">{aviso}</p>}
        <Button type="submit" className="mt-1 w-full py-3">Iniciar sesión</Button>
      </form>
      <p className="mt-9 text-center text-xs text-gris">
        ¿Aún no tienes una cuenta? <Link href="/registro" className="font-semibold text-primario hover:underline">Crear cuenta nueva</Link>
      </p>
    </>
  );
}
