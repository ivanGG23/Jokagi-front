"use client";
// Protege un grupo de rutas por rol. Revisa el token que guardó el login (localStorage):
// sin sesión manda a /login y con otro rol manda a la pantalla de ese rol.
// Es solo para la navegación: los permisos de verdad los valida el backend en cada petición.
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { obtenerToken } from "@/shared/api/cliente";
import type { Rol } from "@/modules/usuarios/types";
import { destinoPorRol, EVENTO_SESION, vigenciaDelToken } from "../sesion";

interface Props {
  rol: Rol;
  children: ReactNode;
}

export function ProtegerRuta({ rol, children }: Props) {
  const router = useRouter();
  const [permitido, setPermitido] = useState(false);

  useEffect(() => {
    function revisar() {
      const sesion = vigenciaDelToken(obtenerToken());
      if (sesion?.rol === rol) {
        setPermitido(true);
        return;
      }
      setPermitido(false);
      router.replace(sesion ? destinoPorRol(sesion.rol) : "/login");
    }
    revisar();
    // Si se cierra la sesión en otra pestaña o desde el menú, se vuelve a revisar
    window.addEventListener(EVENTO_SESION, revisar);
    window.addEventListener("storage", revisar);
    return () => {
      window.removeEventListener(EVENTO_SESION, revisar);
      window.removeEventListener("storage", revisar);
    };
  }, [rol, router]);

  return permitido ? children : null;
}