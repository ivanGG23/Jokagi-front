"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "./Input";

export function PasswordInput(props: Omit<ComponentProps<typeof Input>, "type" | "accionFinal">) {
  const [visible, setVisible] = useState(false);
  return <Input {...props} type={visible ? "text" : "password"} accionFinal={
    <button type="button" aria-label={`${visible ? "Ocultar" : "Mostrar"} ${props.etiqueta.toLowerCase()}`} aria-pressed={visible}
      onClick={() => setVisible(!visible)} className="rounded p-1 focus-visible:outline-2 focus-visible:outline-primario">
      {visible ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  } />;
}
