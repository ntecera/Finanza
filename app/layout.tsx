import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SubTracker - Gestiona tus Suscripciones Digitales",
  description:
    "Dashboard inteligente para rastrear y optimizar el costo de tus suscripciones digitales. Visualiza, filtra y controla tu vida digital.",
  keywords: ["suscripciones", "dashboard", "gastos", "finanzas", "digital"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
