"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [
  { href: "/", label: "Start" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/branchen", label: "Branchen" },
  { href: "/blog", label: "Blog" },
  { href: "/preise", label: "Preise" },
];
export default function Header() {
  const pathname = usePathname();
  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 40, background: "rgba(255,255,255,.86)", backdropFilter: "blur(16px)", borderBottom: "1px solid #e6e9f0" }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 62 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 9, fontWeight: 700, fontSize: 19, letterSpacing: "-.01em" }}>
          <img src="/logo.svg" alt="Praxio Logo" width={26} height={26} /> Praxio
        </Link>
        <nav style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{ padding: "7px 13px", borderRadius: 999, fontSize: 14.5, fontWeight: pathname === l.href ? 700 : 500, color: pathname === l.href ? "#0b1220" : "#5b6472", background: pathname === l.href ? "#f0f2f6" : "transparent" }}>{l.label}</Link>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Link href="/konto" style={{ fontSize: 14.5, fontWeight: 600, color: "#0b1220" }}>Login</Link>
          <Link href="/mini-audit" className="btn" style={{ padding: "9px 16px", fontSize: 14 }}>Mini-Audit buchen</Link>
        </div>
      </div>
    </header>
  );
}
