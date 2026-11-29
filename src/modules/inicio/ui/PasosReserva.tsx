import { Clock3, ListChecks, ShieldCheck } from "lucide-react";

const pasos = [
  { icono: ListChecks, titulo: "Elige tus servicios", texto: "Combina tus servicios favoritos y consulta su duración y precio antes de reservar." },
  { icono: Clock3, titulo: "Selecciona estilista y horario", texto: "Elige a tu profesional y encuentra un bloque de horario que alcance para tus servicios." },
  { icono: ShieldCheck, titulo: "Confirma sin cobro previo", texto: "Revisa el resumen de tu reserva y consulta después los detalles desde Mis citas. Sin cobros en línea." },
];

export function PasosReserva() {
  return (
    <section aria-labelledby="titulo-pasos" className="py-12 lg:py-16">
      <div className="text-center">
        <p className="text-[10px] font-semibold tracking-[0.15em] text-primario">SIMPLE · RÁPIDO · TRANSPARENTE</p>
        <h2 id="titulo-pasos" className="mt-2 text-3xl font-semibold tracking-tight">Cómo reservar en 3 sencillos pasos</h2>
        <p className="mt-2 text-sm text-gris">Una experiencia de reserva cómoda, sin trámites innecesarios.</p>
      </div>
      <div className="mt-9 grid gap-6 md:grid-cols-3">
        {pasos.map(({ icono: Icono, titulo, texto }, indice) => (
          <article key={titulo} className="rounded-2xl bg-superficie p-6 shadow-[0_1px_2px_rgba(15,42,71,0.04)]">
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-xl bg-crema-clara text-primario"><Icono size={22} aria-hidden /></span>
              <span aria-hidden className="text-4xl font-semibold text-borde">0{indice + 1}</span>
            </div>
            <h3 className="mt-5 text-base font-semibold">{titulo}</h3>
            <p className="mt-1 text-sm leading-6 text-gris">{texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
