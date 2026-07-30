import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luca Saboredo — Frontend / Full Stack Developer",
  description:
    "Portfolio de Luca Saboredo, Analista en Sistemas y desarrollador frontend/full stack en Entre Ríos, Argentina.",
  applicationName: "Portfolio de Luca Saboredo",
  authors: [{ name: "Luca Saboredo" }],
  creator: "Luca Saboredo",
  keywords: [
    "Luca Saboredo",
    "Analista en Sistemas",
    "Frontend Developer",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Entre Ríos",
  ],
  openGraph: {
    title: "Luca Saboredo — Frontend / Full Stack Developer",
    description:
      "Productos web reales: ecommerce, plataformas, paneles administrativos, datos e integraciones.",
    type: "website",
    locale: "es_AR",
    siteName: "Portfolio de Luca Saboredo",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${geist.variable} ${bricolage.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
