import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "500", "600", "700"] });
export const metadata: Metadata = {
  title: "Praxio — Dein Betrieb. Deine App. Dein Backend.",
  description: "Praxio baut individuelle Apps, Backends und Terminbuchung für Praxen, Immobilienbüros, Massage- & Wellness-Studios und Gebäudereinigung in Deutschland, Österreich und der Schweiz.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={inter.variable}>
      <body><Header /><main>{children}</main><Footer /><CookieBanner /></body>
    </html>
  );
}
