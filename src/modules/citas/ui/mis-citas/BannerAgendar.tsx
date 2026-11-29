import Link from "next/link";
import { ArrowRight, Flower2 } from "lucide-react";

interface Props {
  /** ¿El cliente ya tiene alguna cita próxima? Cambia el texto del banner. */
  tieneCitasProximas: boolean;
}

/** Invitación a agendar otra cita */
export function BannerAgendar({ tieneCitasProximas }: Props) {
  return (
    <section className="rounded-2xl bg-crema-clara p-6">
      <span className="flex size-12 items-center justify-center rounded-full bg-celeste text-marino">
        <Flower2 className="size-6" />
      </span>
      <h2 className="mt-5 text-[17px] font-semibold text-marino">
        {tieneCitasProximas ? "¿Aún no tienes citas adicionales agendadas?" : "¿Aún no tienes citas agendadas?"}
      </h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-gris">
        Regálate un momento de cuidado personal en nuestro estudio con aromaterapia y bebidas de cortesía.
      </p>
      <Link
        href="/cliente/agendar"
        className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-full bg-superficie px-4 text-[15px] font-semibold text-marino shadow-[0_1px_6px_rgba(15,42,71,0.08)] transition hover:bg-crema"
      >
        {tieneCitasProximas ? "Agendar otra cita" : "Agendar una cita"}
        <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
