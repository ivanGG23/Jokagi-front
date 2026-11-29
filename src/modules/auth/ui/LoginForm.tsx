"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { PasswordInput } from "@/shared/ui/PasswordInput";
import { validarLogin, type DatosLogin, type ErroresLogin } from "../reglas";
import { iniciarSesion } from "../api";
import { destinoPorRol, guardarSesion } from "../sesion";
import { ErrorApi } from "@/shared/api/cliente";

export function LoginForm() {
  const router = useRouter();
  const [datos, setDatos] = useState<DatosLogin>({ correo: "", password: "" });
  const [errores, setErrores] = useState<ErroresLogin>({});
  const [aviso, setAviso] = useState<string | null>(null);
  const [errorServidor, setErrorServidor] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const envioEnCurso = useRef(false);

  function cambiar(campo: keyof DatosLogin, valor: string) {
    setDatos((actual) => ({ ...actual, [campo]: valor }));
    setErrores((actual) => ({ ...actual, [campo]: undefined }));
    setAviso(null);
    setErrorServidor(null);
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (envioEnCurso.current) return;
    const formulario = evento.currentTarget;
    const encontrados = validarLogin(datos);
    setErrores(encontrados);
    setAviso(null);
    setErrorServidor(null);
    const primero = Object.keys(encontrados)[0];
    if (primero) {
      formulario.querySelector<HTMLInputElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    envioEnCurso.current = true;
    setEnviando(true);
    let primerError: string | undefined;
    let completado = false;
    try {
      const sesion = await iniciarSesion(datos);
      guardarSesion(sesion);
      setDatos((actual) => ({ ...actual, password: "" }));
      router.replace(destinoPorRol(sesion.usuario.rol));
      completado = true;
    } catch (error) {
      if (error instanceof ErrorApi) {
        const campos: ErroresLogin = {};
        for (const campo of ["correo", "password"] as const) {
          const mensaje = error.errores?.[campo];
          if (typeof mensaje === "string") campos[campo] = mensaje;
        }
        setErrores(campos);
        primerError = Object.keys(campos)[0];
        setErrorServidor(error.message);
      } else if (error instanceof TypeError) {
        setErrorServidor("No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.");
      } else {
        setErrorServidor(error instanceof Error ? error.message : "No se pudo iniciar sesión. Inténtalo de nuevo.");
      }
    } finally {
      // Mantiene el envío bloqueado mientras Next.js navega después de autenticar.
      if (!completado) {
        envioEnCurso.current = false;
        setEnviando(false);
      }
    }
    if (primerError) requestAnimationFrame(() => formulario.querySelector<HTMLInputElement>(`[name="${primerError}"]`)?.focus());
  }

  return (
    <>
      <form onSubmit={enviar} noValidate aria-busy={enviando} className="mt-6">
        <fieldset disabled={enviando} className="min-w-0 space-y-4 border-0 p-0">
        <div className="relative">
          <Mail size={16} aria-hidden className="pointer-events-none absolute top-[34px] left-3 text-gris" />
          <Input etiqueta="Correo electrónico" name="correo" type="email" autoComplete="username" aria-required="true" estiloRegistro
            className="[&_input]:pl-6" placeholder="ej: sofia.mendoza@correo.com" maxLength={150}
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
        {errorServidor && <p role="alert" className="rounded-lg bg-peligro/10 p-3 text-xs leading-relaxed text-peligro">{errorServidor}</p>}
        <Button type="submit" disabled={enviando} className="mt-1 w-full py-3">{enviando ? "Iniciando sesión…" : "Iniciar sesión"}</Button>
        </fieldset>
      </form>
      <p className="mt-9 text-center text-xs text-gris">
        ¿Aún no tienes una cuenta? <Link href="/registro" className="font-semibold text-primario hover:underline">Crear cuenta nueva</Link>
      </p>
    </>
  );
}
