"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(ref.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", delay: 0.1 }
    );
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav ref={ref} style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0)",
      backdropFilter: scrolled ? "blur(20px) saturate(1.5)" : "none",
      borderBottom: scrolled ? "1px solid rgba(13,14,18,0.08)" : "1px solid transparent",
      transition: "background .3s ease, border-color .3s ease",
    }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "var(--nav-h)" }}>

        {/* Logo */}
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{
            width: 30, height: 30, borderRadius: "8px",
            background: "var(--text)", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L13 11H1L7 1Z" fill="var(--fluo)"/>
            </svg>
          </span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.05rem", letterSpacing: "-0.03em", color: "var(--text)" }}>
            Vektor
          </span>
        </a>

        {/* Desktop links */}
        <div className="desktop-links" style={{ display: "flex", gap: "2.5rem" }}>
          {links.map(l => <a key={l.label} href={l.href} className="nav-link">{l.label}</a>)}
        </div>

        {/* Right CTAs */}
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
          <a href="#contact" className="btn btn-outline desktop-links" style={{ padding: "0.55rem 1.2rem", fontSize: "0.82rem" }}>Let&apos;s talk</a>
          <a href="#contact" className="btn btn-dark" style={{ padding: "0.55rem 1.2rem", fontSize: "0.82rem" }}>
            Book a call
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6h7M6.5 2.5l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <button onClick={() => setOpen(!open)} className="burger" aria-label="Menu"
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "4px", color: "var(--text)" }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {open
                ? <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                : <><line x1="3" y1="7" x2="19" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="3" y1="13" x2="19" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)", borderTop: "1px solid var(--border)", padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {links.map(l => <a key={l.label} href={l.href} className="nav-link" style={{ fontSize: "1.05rem" }} onClick={() => setOpen(false)}>{l.label}</a>)}
          <a href="#contact" className="btn btn-dark" style={{ width: "fit-content" }} onClick={() => setOpen(false)}>Book a call</a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-links { display: none !important; }
          .burger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
