// Validaciones de presentación. El backend deberá validarlas de nuevo al implementar el registro.
export interface DatosRegistro {
  nombre: string;
  correo: string;
  telefono: string;
  password: string;
  confirmar: string;
}
export type ErroresRegistro = Partial<Record<keyof DatosRegistro, string>>;

export function validarRegistro(datos: DatosRegistro): ErroresRegistro {
  const errores: ErroresRegistro = {};
  if (datos.nombre.trim().length < 2) errores.nombre = "Escribe tu nombre completo.";
  else if (datos.nombre.trim().length > 100) errores.nombre = "Usa un máximo de 100 caracteres.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) errores.correo = "Escribe un correo electrónico válido.";
  else if (datos.correo.trim().length > 254) errores.correo = "El correo es demasiado largo.";
  if (!/^\d{10}$/.test(datos.telefono)) errores.telefono = "Escribe los 10 dígitos de tu teléfono.";
  if (datos.password.length < 8 || !/[a-záéíóúüñ]/i.test(datos.password) || !/\d/.test(datos.password)) {
    errores.password = "Usa al menos 8 caracteres, con letras y números.";
  }
  if (!datos.confirmar) errores.confirmar = "Confirma tu contraseña.";
  else if (datos.confirmar !== datos.password) errores.confirmar = "Las contraseñas no coinciden.";
  return errores;
}

export type DatosLogin = Pick<DatosRegistro, "correo" | "password">;
export type ErroresLogin = Partial<Record<keyof DatosLogin, string>>;

/** El acceso solo exige una contraseña presente; las reglas de creación son del registro. */
export function validarLogin(datos: DatosLogin): ErroresLogin {
  const errores: ErroresLogin = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim()) || datos.correo.trim().length > 254) {
    errores.correo = "Escribe un correo electrónico válido.";
  }
  if (!datos.password) errores.password = "Escribe tu contraseña.";
  return errores;
}
