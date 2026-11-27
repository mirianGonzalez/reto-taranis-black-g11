import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taranis Black — Copiloto de Marketing IA, Dirección Visual & Gobernanza HITL",
  description:
    "Plataforma interactiva del Reto Taranis Black (Challenge ONE G11): AI Canvas estratégico, simulador offline con 12 piezas multicanal, validación HITL real, Estudio Visual, Triaje CU3 y pestaña opcional de IA en vivo.",
  openGraph: {
    title: "Taranis Black — Plataforma Interactiva de Marketing con IA Responsable",
    description:
      "Simulador multicanal offline (12 piezas Diciembre 2026), control Human-in-the-Loop (HITL), Estudio Visual y modo IA en vivo (Servidor o BYOK).",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-taranis-bg font-sans text-taranis-ink antialiased selection:bg-taranis-oak/30 selection:text-taranis-ink">
        {children}
      </body>
    </html>
  );
}
