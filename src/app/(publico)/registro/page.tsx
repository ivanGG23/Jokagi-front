import Link from "next/link";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

export default function PaginaRegistro() {
  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <div className="rounded-2xl bg-crema/60 p-8">
        <h1 className="text-2xl font-extrabold">Crear cuenta</h1>
        <p className="mt-1 text-sm text-marino/70">Regístrate para agendar y consultar tus citas.</p>

        {/* TODO: conectar con POST /api/auth/registro (crea un usuario con rol cliente) */}
        <form className="mt-6 space-y-4">
          <Input etiqueta="Nombre completo" name="nombre" />
          <Input etiqueta="Correo electrónico" name="correo" type="email" />
          <Input etiqueta="Teléfono (10 dígitos)" name="telefono" inputMode="numeric" />
          <Input etiqueta="Contraseña" name="password" type="password" />
          <Input etiqueta="Confirmar contraseña" name="confirmar" type="password" />
          <Button className="w-full">Crear cuenta</Button>
        </form>

        <p className="mt-5 text-center text-sm text-marino/70">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="font-semibold text-primario">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
