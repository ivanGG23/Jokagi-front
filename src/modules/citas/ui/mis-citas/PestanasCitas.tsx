export type Pestana = "proximas" | "historial";

interface Props {
  activa: Pestana;
  onCambiar: (pestana: Pestana) => void;
  totalProximas: number;
  totalHistorial: number;
}

/** Pestañas "Próximas citas" / "Historial" con el número de citas de cada una */
export function PestanasCitas({ activa, onCambiar, totalProximas, totalHistorial }: Props) {
  const pestanas = [
    { id: "proximas" as const, texto: "Próximas citas", total: totalProximas, sufijo: totalProximas === 1 ? "activa" : "activas" },
    { id: "historial" as const, texto: "Historial", total: totalHistorial, sufijo: totalHistorial === 1 ? "pasada" : "pasadas" },
  ];

  return (
    <div role="tablist" aria-label="Mis citas" className="inline-flex rounded-full bg-piedra/70 p-1">
      {pestanas.map(({ id, texto, total, sufijo }) => {
        const seleccionada = id === activa;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={seleccionada}
            onClick={() => onCambiar(id)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm transition sm:gap-2.5 sm:px-6 sm:text-[15px] ${
              seleccionada
                ? "bg-superficie font-semibold text-marino shadow-[0_2px_8px_rgba(15,42,71,0.08)]"
                : "font-medium text-gris hover:text-marino"
            }`}
          >
            {texto}
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                seleccionada ? "bg-celeste font-semibold text-noche" : "bg-piedra text-gris"
              }`}
            >
              {total}
              <span className="hidden sm:inline"> {sufijo}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
