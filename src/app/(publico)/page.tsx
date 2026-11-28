import Link from "next/link";
import { clasesBoton } from "@/shared/ui/Button";
import { Marcador } from "@/shared/ui/Marcador";

const PASOS = [
  { numero: 1, titulo: "Elige tus servicios", texto: "Revisa el catálogo con duración y precio." },
  { numero: 2, titulo: "Escoge estilista y horario", texto: "Solo verás los horarios donde caben tus servicios." },
  { numero: 3, titulo: "Confirma tu cita", texto: "Consúltala o cancélala desde Mis citas." },
];

export default function PaginaInicio() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <section className="py-10 text-center">
        <h1 className="text-4xl font-extrabold">Agenda tu cita en JOKAGI</h1>
        <p className="mx-auto mt-3 max-w-xl text-marino/70">
          Reserva en línea con tu estilista favorita, sin llamadas ni esperas.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/cliente/agendar" className={clasesBoton("primario")}>
            Reservar ahora
          </Link>
          <Link href="/cliente/servicios" className={clasesBoton("suave")}>
            Ver servicios
          </Link>
        </div>
      </section>

      <section className="mb-10 grid gap-4 sm:grid-cols-3">
        {PASOS.map((paso) => (
          <div key={paso.numero} className="rounded-2xl bg-crema/60 p-5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-celeste text-sm font-bold text-primario">
              {paso.numero}
            </span>
            <h2 className="mt-3 font-bold">{paso.titulo}</h2>
            <p className="mt-1 text-sm text-marino/70">{paso.texto}</p>
          </div>
        ))}
      </section>

      <Marcador
        titulo="Servicios más pedidos"
        pendientes={[
          "Tarjetas con los servicios destacados: nombre, duración y precio",
          "Datos: tabla servicio (solo los activos)",
        ]}
      />
    </div>
  );
}
