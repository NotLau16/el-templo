import type { Metadata, Viewport } from "next";
import { Playfair_Display, Anton, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "El Templo Sandwichería · Nueva Córdoba",
  description: "Los sándwiches más cargados de Córdoba. Pan ciabatta de masa madre, todos los días. Abierto hasta las 6 AM jueves a sábado.",
};
export const viewport: Viewport = { themeColor: "#4A0810" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${playfair.variable} ${anton.variable} ${jakarta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
