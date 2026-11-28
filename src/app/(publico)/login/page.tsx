import Link from "next/link";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

export default function PaginaLogin() {
  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <div className="rounded-2xl bg-crema/60 p-8">
        <h1 className="text-2xl font-extrabold">Iniciar sesión</h1>
        <p className="mt-1 text-sm text-marino/70">Entra con tu correo y contraseña.</p>

        {/* TODO: conectar con POST /api/auth/login; según el rol, llevar a /cliente, /estilista o /admin */}
        <form className="mt-6 space-y-4">
          <Input etiqueta="Correo electrónico" name="correo" type="email" placeholder="correo@ejemplo.com" />
          <Input etiqueta="Contraseña" name="password" type="password" />
          <Button className="w-full">Entrar</Button>
        </form>

        <p className="mt-5 text-center text-sm text-marino/70">
          ¿Aún no tienes cuenta?{" "}
          <Link href="/registro" className="font-semibold text-primario">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
}
