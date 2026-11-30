import { MisCitasVista } from "@/modules/citas/ui/mis-citas/MisCitasVista";
import { SesionActiva } from "@/modules/citas/ui/mis-citas/SesionActiva";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";

export default function PaginaMisCitas() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Mi bienestar JOKAGI"
        titulo="Mis citas"
        descripcion="Consulta y administra tus citas programadas y tu historial de bienestar en JOKAGI con atención personalizada."
      >
        <SesionActiva />
      </EncabezadoSeccion>

      {/* Las citas se piden desde el navegador: el token de la sesión vive ahí (GET /api/citas/mias) */}
      <MisCitasVista />
    </>
  );
}
