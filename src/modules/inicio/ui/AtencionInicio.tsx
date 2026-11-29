import Link from "next/link";
import { ArrowRight, Smile } from "lucide-react";
import { clasesBoton } from "@/shared/ui/Button";

export function AtencionInicio() {
  return (
    <section aria-labelledby="titulo-atencion" className="my-12 flex flex-wrap items-center gap-5 rounded-3xl bg-celeste/70 px-8 py-9 lg:my-16">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-superficie text-primario"><Smile size={29} aria-hidden /></span>
      <div className="min-w-0 flex-1"><h2 id="titulo-atencion" className="text-base font-semibold">Servicio atento y cercano</h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-gris">Tu tiempo y tu estilo importan. Elige tus servicios con calma, consulta los horarios disponibles y prepara tu próxima visita a JOKAGI.</p></div>
      <Link href="/cliente/agendar" className={clasesBoton("primario", "shrink-0", "pildora")}>Reservar ahora <ArrowRight size={16} aria-hidden /></Link>
    </section>
  );
}
