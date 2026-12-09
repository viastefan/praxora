"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { clearAccount, loadAccount, type Account } from "../lib/leads";

const links = [
  { href: "/", label: "Start" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/branchen", label: "Branchen" },
  { href: "/blog", label: "Blog" },
  { href: "/preise", label: "Preise" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [account, setAccount] = useState<Account | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Header stays transparent over the whole hero and only turns white
  // once the hero is scrolled past (statement section). On subpages
  // without a hero it is white from the start, so it never disappears.
  useEffect(() => {
    const onScroll = () => {
      if (pathname !== "/") { setScrolled(true); return; }
      const hero = document.querySelector(".hero-wrap") as HTMLElement | null;
      const switchAt = hero ? hero.offsetHeight - window.innerHeight - 40 : 600;
      setScrolled(window.scrollY > Math.max(400, switchAt));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [pathname]);

  useEffect(() => {
    setAccount(loadAccount());
    const onStorage = () => setAccount(loadAccount());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const initials = account
    ? account.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()
    : "";

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="header-inner">
        <Link href="/" className="brand">
          <img src="/logo.svg" alt="Praxio Logo" width={30} height={30} />
          <span className="brand-name">Praxio</span>
          <span className="dach-pill">DACH</span>
        </Link>
        <nav className="main-nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "nav-link active" : "nav-link"}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          {account ? (
            <div className="profile-wrap" ref={menuRef}>
              <button
                type="button"
                className="avatar"
                aria-label={`Profil von ${account.name}`}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
              >
                {account.avatarUrl ? (
                  <img src={account.avatarUrl} alt="" />
                ) : (
                  initials || "P"
                )}
              </button>
              {menuOpen && (
                <div className="profile-pop">
                  <div className="profile-pop-head">
                    <span className="avatar small">
                      {account.avatarUrl ? (
                        <img src={account.avatarUrl} alt="" />
                      ) : (
                        initials || "P"
                      )}
                    </span>
                    <div><strong>{account.name}</strong><span>{account.email}</span></div>
                  </div>
                  <Link href="/konto" onClick={() => setMenuOpen(false)}>Profil</Link>
                  <Link href="/konto" onClick={() => setMenuOpen(false)}>Meine Projekte</Link>
                  <Link href="/konto" onClick={() => setMenuOpen(false)}>Konto-Einstellungen</Link>
                  <button
                    type="button"
                    onClick={() => { clearAccount(); setAccount(null); setMenuOpen(false); }}
                  >
                    Abmelden
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/konto" className="login-link">Login</Link>
          )}
          <Link href="/mini-audit" className="btn mini-audit-btn">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5" /><path d="M9 10h6M9 14h4" /></svg>
            Mini-Audit buchen
          </Link>
        </div>
      </div>
    </header>
  );
}
