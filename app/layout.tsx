import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";
import LeadSourceTracker from "../components/LeadSourceTracker";
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", weight: ["400", "500", "600"] });
export const metadata: Metadata = {
  title: "Praxio — Dein Betrieb. Deine App. Dein Backend.",
  description: "Praxio baut individuelle Apps, Backends und Terminbuchung für Praxen, Immobilienbüros, Massage- & Wellness-Studios und Gebäudereinigung in Deutschland, Österreich und der Schweiz.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={geist.variable}>
      <body><Header /><main>{children}</main><Footer /><CookieBanner /><LeadSourceTracker /></body>
    </html>
  );
}
