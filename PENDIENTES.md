# Pendientes del frontend

## Imágenes y Supabase Storage

- [x] Conectar las imágenes de servicios que entrega el backend como `imagen_url`.
- [x] Agregar carga, reemplazo y eliminación de imagen desde el formulario de servicios del administrador.
- [x] Validar JPEG, PNG y WebP de hasta 5 MiB en la interfaz; el backend valida el contenido real.
- [x] Mostrar las imágenes en catálogo, destacados de la landing y tabla administrativa, con respaldo cuando faltan o fallan.
- [x] Consultar el mismo catálogo en la landing y el agendamiento, conservando los mocks existentes.
- [ ] Probar con un administrador real la carga, reemplazo y eliminación en Supabase y verificar lectura pública. Las comprobaciones de desarrollo usan respuestas simuladas; no suben ni borran imágenes reales.
- [ ] Definir el endpoint y almacenamiento de la fotografía principal del salón y conectarla a la landing. Sigue usando una presentación provisional.

Contrato actual del backend: bucket público `servicios`; `imagen_path` se conserva solo en el servidor y la API devuelve `imagen_url`. Las cargas se envían en el campo de archivo `imagen`; para quitar una imagen se envía `eliminar_imagen=true` al editar. No se suben y eliminan a la vez. El frontend nunca necesita las claves de Supabase.

Para activar los datos reales: `NEXT_PUBLIC_USAR_MOCK=false` y `NEXT_PUBLIC_API_URL=http://localhost:4000/api` en el entorno local, seguido de un reinicio del frontend. El backend debe estar ejecutándose. El modo mock se conserva y no admite subir archivos.

Puntos de integración: `src/modules/servicios/api.ts`, `src/modules/servicios/imagenes.ts`, `src/modules/servicios/ui/SelectorImagenServicio.tsx`, `src/shared/ui/ImagenOpcional.tsx` y `src/modules/inicio/ui/ServiciosDestacados.tsx`.

## Contenido del establecimiento

- [x] Dirección confirmada: Calle Central Norte, Suchiapa, Chiapas. Centralizada en `src/shared/utils/contacto.ts`.
- [ ] Confirmar horarios, datos de contacto y textos comerciales antes de mostrarlos como información real.

## Acuerdo de trabajo

Los archivos de mocks (`mock.ts` o `mocks.ts`) y `reglas.ts` se conservan. Antes de modificarlos se debe avisar qué archivo se propone cambiar y por qué.
