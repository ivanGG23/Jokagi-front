import type { ButtonHTMLAttributes } from "react";

export type VarianteBoton = "primario" | "oscuro" | "suave" | "peligro";

const estilos: Record<VarianteBoton, string> = {
  primario: "bg-primario text-white hover:opacity-90",
  oscuro: "bg-marino text-white hover:opacity-90",
  suave: "bg-crema text-marino hover:opacity-80",
  peligro: "bg-peligro text-white hover:opacity-90",
};

/** Clases de un botón; sirve también para darle aspecto de botón a un <Link>. */
export function clasesBoton(variante: VarianteBoton = "primario", extra = ""): string {
  return `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${estilos[variante]} ${extra}`;
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteBoton;
}

export function Button({ variante = "primario", type = "button", className = "", ...props }: Props) {
  return <button type={type} className={clasesBoton(variante, className)} {...props} />;
}
