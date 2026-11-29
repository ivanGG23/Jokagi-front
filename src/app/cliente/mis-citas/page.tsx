import { MisCitasVista } from "@/modules/citas/ui/mis-citas/MisCitasVista";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
// TODO backend: reemplazar por el cliente de la sesión y GET /api/citas/mias
import { citasDePrueba, clienteDePrueba } from "@/modules/citas/mock";

export default function PaginaMisCitas() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Mi bienestar JOKAGI"
        titulo="Mis citas"
        descripcion="Consulta y administra tus citas programadas y tu historial de bienestar en JOKAGI con atención personalizada."
      >
        <p className="inline-flex items-center gap-2 rounded-full bg-superficie px-4 py-1.5 text-[13px] text-marino shadow-[0_1px_6px_rgba(15,42,71,0.06)]">
          <span aria-hidden className="size-2 rounded-full bg-primario" />
          Sesión activa: {clienteDePrueba.nombre}
        </p>
      </EncabezadoSeccion>

      <MisCitasVista citas={citasDePrueba} />
    </>
  );
}
