import Link from "next/link";
import { ArrowDown, CalendarDays, MapPin, Scissors, Sparkles, Sprout } from "lucide-react";
import { clasesBoton } from "@/shared/ui/Button";
import { ImagenOpcional } from "@/shared/ui/ImagenOpcional";

export function PresentacionInicio({ imagenUrl }: { imagenUrl?: string | null }) {
  return (
    <section aria-labelledby="titulo-inicio" className="grid items-center gap-14 py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24 lg:py-16">
      <div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-crema px-4 py-1 text-[10px] font-semibold tracking-wider text-primario">
          <Sprout size={14} aria-hidden />UN MOMENTO PARA TI
        </p>
        <h1 id="titulo-inicio" className="mt-5 max-w-xl text-4xl leading-tight font-semibold tracking-tight text-marino lg:text-[44px]">Tu próximo momento para ti</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-gris">Cortes, peinados, color y cuidado personal. Encuentra tus servicios favoritos y reserva un espacio para ti en JOKAGI, a tu ritmo y en un solo lugar.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/cliente/agendar" className={clasesBoton("primario", "shadow-sm", "pildora")}>Agendar cita <CalendarDays size={16} aria-hidden /></Link>
          <Link href="#servicios" className={clasesBoton("blanco", "", "pildora")}>Explorar servicios <ArrowDown size={15} aria-hidden /></Link>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md">
        <ImagenOpcional src={imagenUrl} alt="Interior del salón JOKAGI" prioritaria className="aspect-[9/10] rounded-3xl bg-crema shadow-[0_14px_24px_-16px_rgba(15,42,71,0.4)]"
          respaldo={<div className="absolute inset-0 flex flex-col items-center justify-center bg-linear-to-br from-crema-clara via-crema to-celeste/60 px-8 text-center">
            <div aria-hidden className="absolute inset-10 rounded-t-full border border-marino/10" />
            <span className="relative flex size-24 items-center justify-center rounded-full bg-superficie/70 text-primario"><Scissors size={38} strokeWidth={1.2} aria-hidden /></span>
            <p className="relative mt-6 text-2xl font-semibold tracking-tight text-marino">JOKAGI <span className="text-xs tracking-widest text-primario">BEAUTY</span></p>
            <p className="relative mt-2 text-sm text-gris">Un espacio para renovar tu estilo</p>
          </div>} />
        <div className="absolute -top-4 left-4 flex items-center gap-3 rounded-2xl bg-superficie px-4 py-3 shadow-sm lg:-left-6">
          <span className="flex size-9 items-center justify-center rounded-full bg-celeste text-primario"><Sparkles size={17} aria-hidden /></span>
          <div><p className="text-xs font-semibold">Cuidado a tu estilo</p><p className="mt-0.5 text-xs text-gris">Elige tu próximo momento</p></div>
        </div>
        <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-xl bg-superficie/95 px-4 py-3">
          <MapPin size={20} className="shrink-0 text-primario" aria-hidden />
          <div><p className="text-xs font-semibold">JOKAGI Studio</p><p className="mt-0.5 text-[10px] tracking-wider text-gris">TU CITA, A TU RITMO</p></div>
          <span className="ml-auto rounded-full bg-crema px-3 py-1 text-[10px] font-medium">Reserva en línea</span>
        </div>
      </div>
    </section>
  );
}
