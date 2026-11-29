import type { Metadata } from "next";
import { connection } from "next/server";
import { listarServiciosActivos } from "@/modules/servicios/api";
import type { Servicio } from "@/modules/servicios/types";
import { imagenSalon, serviciosDestacados } from "@/modules/inicio/contenido";
import { AtencionInicio } from "@/modules/inicio/ui/AtencionInicio";
import { PasosReserva } from "@/modules/inicio/ui/PasosReserva";
import { PresentacionInicio } from "@/modules/inicio/ui/PresentacionInicio";
import { ServiciosDestacados } from "@/modules/inicio/ui/ServiciosDestacados";

export const metadata: Metadata = {
  title: "JOKAGI Beauty | Tu próximo momento para ti",
  description: "Explora los servicios de JOKAGI y elige servicios, estilista y horario para tu próxima cita.",
};

export default async function PaginaInicio() {
  await connection();
  let servicios: Servicio[] = [];
  let error: string | null = null;
  try {
    servicios = await listarServiciosActivos();
  } catch {
    error = "No pudimos cargar los servicios. Intenta de nuevo en unos minutos.";
  }
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-10">
      <PresentacionInicio imagenUrl={imagenSalon} />
      <PasosReserva />
      <ServiciosDestacados servicios={servicios} presentaciones={serviciosDestacados} error={error} />
      <AtencionInicio />
    </div>
  );
}
