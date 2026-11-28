interface Props {
  titulo?: string;
  pendientes: string[];
}

/** Recuadro TEMPORAL que dice qué va en la pantalla. Se borra cuando se construye la pantalla real. */
export function Marcador({ titulo = "Pendiente de construir", pendientes }: Props) {
  return (
    <section className="rounded-2xl border-2 border-dashed border-marino/20 bg-crema/50 p-6">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-marino/60">{titulo}</h2>
      <ul className="list-disc space-y-1.5 pl-5 text-sm text-marino/80">
        {pendientes.map((texto) => (
          <li key={texto}>{texto}</li>
        ))}
      </ul>
    </section>
  );
}
