import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "JOKAGI Studio",
  description: "Agenda de citas de la estética JOKAGI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      {/* suppressHydrationWarning: algunas extensiones del navegador (gestores de contraseñas, traductores)
          agregan atributos al <body> antes de que React cargue y provocan un aviso falso en desarrollo. */}
      <body className="min-h-screen bg-fondo font-sans text-marino antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}