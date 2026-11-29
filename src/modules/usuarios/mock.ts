import type { Usuario } from "./types";

// Datos de prueba. TEMPORAL: se borra cuando el backend esté listo.
const clientes = [
  "Mariana Ruiz Estrada", "Sofía Herrera", "Valeria Núñez", "Daniela Ortiz", "Paola Reyes",
  "Fernanda Cruz", "Lucía Mendoza", "Andrea Salinas", "Regina Torres", "Camila Duarte",
];

export const USUARIOS_MOCK: Usuario[] = [
  { id_usuario: 91, nombre: "Camila Morales", correo: "camila.morales@jokagi.com", telefono: "5512345678", rol: "estilista", especialidad: "Colorimetría & Balayage" },
  { id_usuario: 94, nombre: "Rodrigo Valdés", correo: "rodrigo.v@jokagi.com", telefono: "5598765432", rol: "estilista", especialidad: "Corte de Autor y Texturas" },
  { id_usuario: 95, nombre: "Karolina Pérez", correo: "karolina@jokagi.com", telefono: "5544001122", rol: "estilista", especialidad: "Manicure y uñas" },
  { id_usuario: 1, nombre: "Laura Admin", correo: "laura@jokagi.com", telefono: "5544332211", rol: "administrador", especialidad: null },
  ...clientes.map((nombre, i): Usuario => ({
    id_usuario: 10 + i,
    nombre,
    correo: `${nombre.split(" ")[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}@correo.com`,
    telefono: `55${String(49201834 + i * 1117).padStart(8, "0")}`,
    rol: "cliente",
    especialidad: null,
  })),
];