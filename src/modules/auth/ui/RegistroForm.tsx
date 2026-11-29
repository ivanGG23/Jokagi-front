"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, AtSign, CheckCircle2, ChevronRight, Info, ShieldCheck, Smartphone, UserRound } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { PasswordInput } from "@/shared/ui/PasswordInput";
import { validarRegistro, type DatosRegistro, type ErroresRegistro } from "../reglas";

const INICIAL: DatosRegistro = { nombre: "", correo: "", telefono: "", password: "", confirmar: "" };

export function RegistroForm() {
  const [datos, setDatos] = useState(INICIAL);
  const [errores, setErrores] = useState<ErroresRegistro>({});
  const [aviso, setAviso] = useState(false);

  function cambiar(campo: keyof DatosRegistro, valor: string) {
    setDatos((actual) => ({ ...actual, [campo]: valor }));
    setErrores((actual) => ({ ...actual, [campo]: undefined, ...(campo === "password" ? { confirmar: undefined } : {}) }));
    setAviso(false);
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const encontrados = validarRegistro(datos);
    setErrores(encontrados);
    setAviso(false);
    const primero = Object.keys(encontrados)[0];
    if (primero) {
      evento.currentTarget.querySelector<HTMLInputElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    // Sin llamadas HTTP ni almacenamiento de contraseñas durante la etapa de frontend.
    setAviso(true);
  }

  return (
    <div className="relative overflow-hidden rounded-t-2xl rounded-b-xl bg-superficie px-6 pt-10 pb-16 sm:px-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-celeste via-primario to-marino" />
      <form onSubmit={enviar} noValidate className="space-y-5">
        <Input etiqueta="Nombre completo" name="nombre" autoComplete="name" placeholder="Mariana Ruiz Estrada" required estiloRegistro maxLength={100}
          value={datos.nombre} onChange={(e) => cambiar("nombre", e.target.value)} error={errores.nombre}
          accionFinal={<UserRound size={16} aria-hidden />} ayuda={<><Info size={12} className="mt-0.5 shrink-0 text-primario" />Cómo te llamaremos al recibirte en el salón</>} />
        <Input etiqueta="Correo electrónico" name="correo" type="email" autoComplete="email" placeholder="mariana@correo.com" required estiloRegistro maxLength={254}
          value={datos.correo} onChange={(e) => cambiar("correo", e.target.value)} error={errores.correo}
          accionFinal={<AtSign size={17} aria-hidden />} ayuda="Usarás este correo para iniciar sesión y consultar tus citas." />
        <div className="relative">
          <span aria-label="Código de país: México, más 52" className="absolute top-[23px] left-0 flex h-10 items-center rounded-lg bg-crema px-3 text-xs font-semibold">+52</span>
          <Input className="[&>div:nth-child(2)]:ml-16" etiqueta="Teléfono celular" name="telefono" type="tel" autoComplete="tel-national" inputMode="numeric" placeholder="55 4920 1834" required estiloRegistro maxLength={10}
            detalleEtiqueta={<span className="text-[10px] font-semibold tracking-wider text-primario">10 DÍGITOS</span>}
            value={datos.telefono} onChange={(e) => cambiar("telefono", e.target.value.replace(/\D/g, "").slice(0, 10))} error={errores.telefono}
            accionFinal={<Smartphone size={17} aria-hidden />} ayuda="Un número de contacto para tus citas en JOKAGI." />
        </div>
        <div className="grid grid-cols-2 items-start gap-4">
          <PasswordInput etiqueta="Contraseña" name="password" autoComplete="new-password" placeholder="••••••••" required estiloRegistro
            value={datos.password} onChange={(e) => cambiar("password", e.target.value)} error={errores.password} ayuda="Mín. 8 caracteres (letras y números)" />
          <PasswordInput etiqueta="Confirmar contraseña" name="confirmar" autoComplete="new-password" placeholder="••••••••" required estiloRegistro
            value={datos.confirmar} onChange={(e) => cambiar("confirmar", e.target.value)} error={errores.confirmar}
            ayuda={<><CheckCircle2 size={12} className="mt-0.5 shrink-0" />{datos.confirmar && datos.confirmar === datos.password ? "Las contraseñas coinciden" : "Verificar coincidencia"}</>} />
        </div>
        <div className="flex gap-2 rounded-xl bg-crema-clara px-4 py-4 text-[13px] leading-relaxed text-gris">
          <ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-primario" />
          <p>Usaremos tus datos para gestionar tu cuenta y tus citas en la estética. Respetamos tu privacidad y <strong className="font-semibold text-marino">no enviamos spam.</strong></p>
        </div>
        {Object.values(errores).some(Boolean) && <p role="alert" className="text-sm text-peligro">Revisa los campos señalados antes de continuar.</p>}
        {aviso && <p role="status" className="rounded-lg bg-celeste p-3 text-sm leading-relaxed text-marino">Los datos son válidos. Esta es una demostración del formulario; tu cuenta todavía no se ha creado. El registro se habilitará al conectar el backend.</p>}
        <Button type="submit" className="w-full shadow-sm">Crear cuenta <ArrowRight size={17} aria-hidden /></Button>
      </form>
      <p className="mt-11 flex items-center justify-center gap-1 text-sm text-gris">
        ¿Ya tienes cuenta? <Link href="/login" className="inline-flex items-center font-semibold text-primario hover:underline">Iniciar sesión <ChevronRight size={14} aria-hidden /></Link>
      </p>
    </div>
  );
}
