import type { ButtonHTMLAttributes } from "react";

export type VarianteBoton = "primario" | "oscuro" | "suave" | "peligro" | "blanco";
export type FormaBoton = "normal" | "pildora";

const estilos: Record<VarianteBoton, string> = {
  primario: "bg-primario text-white hover:opacity-90",
  oscuro: "bg-marino text-white hover:opacity-90",
  suave: "bg-crema text-marino hover:opacity-80",
  peligro: "bg-peligro text-white hover:opacity-90",
  blanco: "bg-superficie text-marino shadow-[0_1px_6px_rgba(15,42,71,0.08)] hover:bg-crema-clara",
};

const formas: Record<FormaBoton, string> = {
  normal: "rounded-lg px-4 py-2.5 text-sm",
  pildora: "h-12 whitespace-nowrap rounded-full px-6 text-[15px]", // botones redondos del Figma
};

/** Clases de un botón; sirve también para darle aspecto de botón a un <Link>. */
export function clasesBoton(variante: VarianteBoton = "primario", extra = "", forma: FormaBoton = "normal"): string {
  return `inline-flex items-center justify-center gap-2 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${formas[forma]} ${estilos[variante]} ${extra}`;
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteBoton;
  forma?: FormaBoton;
}

export function Button({ variante = "primario", forma = "normal", type = "button", className = "", ...props }: Props) {
  return <button type={type} className={clasesBoton(variante, className, forma)} {...props} />;
}
