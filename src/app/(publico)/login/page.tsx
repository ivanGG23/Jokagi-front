import type { Metadata } from "next";
import { Sprout } from "lucide-react";
import { LoginForm } from "@/modules/auth/ui/LoginForm";

export const metadata: Metadata = { title: "Iniciar sesión | JOKAGI" };

export default function PaginaLogin() {
  return (
    <div className="mx-auto max-w-md px-4 pt-16 pb-16">
      <section aria-labelledby="titulo-login" className="rounded-xl bg-linear-to-bl from-celeste/35 via-superficie to-superficie px-8 pt-8 pb-9 shadow-[0_12px_24px_-16px_rgba(15,42,71,0.25)]">
        <div className="text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-crema-clara text-primario">
            <Sprout size={24} strokeWidth={1.7} aria-hidden />
          </span>
          <p className="mt-2 text-base font-bold tracking-wide text-marino">JOKAGI <span className="text-[9px] font-semibold tracking-[0.12em] text-primario">STUDIO</span></p>
          <h1 id="titulo-login" className="mt-1 text-xl font-semibold text-marino">Bienvenido de vuelta</h1>
          <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-gris">Ingresa a tu cuenta para gestionar tus citas y tratamientos en un solo lugar.</p>
        </div>
        <LoginForm />
      </section>
    </div>
  );
}
