import { MiPerfil } from "@/modules/auth/ui/MiPerfil";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";

export default function PaginaMiPerfil() {
  return (
    <>
      <EncabezadoSeccion etiqueta="Mi cuenta" titulo="Mi perfil" descripcion="Los datos de tu cuenta en JOKAGI." />
      <MiPerfil />
    </>
  );
}
