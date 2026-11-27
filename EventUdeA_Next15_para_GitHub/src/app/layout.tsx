import type { Metadata } from "next";
import "../index.css";

export const metadata: Metadata = {
  title: "EventUdeA",
  description: "Gestión centralizada de eventos de la Universidad de Antioquia",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
