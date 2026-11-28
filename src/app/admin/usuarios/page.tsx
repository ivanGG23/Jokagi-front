import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaUsuarios() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Módulo central de administración"
        titulo="Gestión de Usuarios"
        descripcion="Consulta y administra clientes, estilistas y administradores del sistema."
      />
      <Marcador
        pendientes={[
          "Buscador y filtros por rol: Todos, Clientes, Estilistas, Administradores",
          "Tabla: nombre, correo, teléfono, rol, especialidad y acciones",
          "Modal de crear / editar; el administrador crea a los estilistas (con especialidad)",
          "Los clientes se registran solos desde /registro",
          "Datos: usuario, rol y estilista",
        ]}
      />
    </>
  );
}
