# Pendientes del frontend

## Imágenes y Supabase Storage

- [ ] Implementar Supabase Storage y definir el bucket y sus permisos de acceso.
- [ ] Subir las fotografías del salón y de los servicios cuando estén disponibles.
- [ ] Definir con el backend cómo asociar cada imagen a su servicio y entregar sus URLs al frontend (públicas o firmadas según la política elegida).
- [ ] Conectar la URL del salón y las imágenes de los servicios con la landing. Hoy se reciben como propiedades opcionales y se usa una presentación provisional cuando faltan o fallan.
- [ ] Verificar permisos, expiración de URLs firmadas, imágenes fallidas y proporciones al integrar el almacenamiento.

Puntos de integración: `src/modules/inicio/contenido.ts`, `src/modules/inicio/ui/PresentacionInicio.tsx`, `src/modules/servicios/ui/TarjetaServicioDestacado.tsx` y `src/shared/ui/ImagenOpcional.tsx`.

El almacenamiento sigue pendiente. No se ha creado ningún bucket ni subido fotografías. Las URLs aún no están conectadas a una API. No se deben introducir credenciales de Supabase en componentes del navegador.

## Contenido del establecimiento

- [ ] Confirmar dirección, horarios, datos de contacto y textos comerciales antes de mostrarlos como información real.

## Acuerdo de trabajo

Los archivos de mocks (`mock.ts` o `mocks.ts`) y `reglas.ts` se conservan. Antes de modificarlos se debe avisar qué archivo se propone cambiar y por qué.
