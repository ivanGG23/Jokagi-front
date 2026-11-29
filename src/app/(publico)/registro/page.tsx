import type { Metadata } from "next";
import { RegistroForm } from "@/modules/auth/ui/RegistroForm";

export const metadata: Metadata = { title: "Crea tu cuenta | JOKAGI" };

export default function PaginaRegistro() {
  return (
    <div className="mx-auto max-w-xl px-4 pb-10">
      <section aria-labelledby="titulo-registro" className="pt-20 pb-12 text-center">
        <span className="inline-flex items-center gap-1 rounded-full bg-crema px-4 py-1 text-[10px] font-semibold tracking-[0.12em] text-primario">
          <span aria-hidden className="size-1.5 rounded-full bg-primario" />ESTUDIO DE BELLEZA
        </span>
        <h1 id="titulo-registro" className="mt-2 text-3xl font-semibold tracking-tight text-marino">Crea tu cuenta en JOKAGI</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gris">Regístrate para reservar citas personalizadas y consultar tu historial.</p>
      </section>
      <RegistroForm />
    </div>
  );
}
