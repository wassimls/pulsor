"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const avatars = [
  { initials: "AM", bg: "#e8f5e9", color: "#2e7d32" },
  { initials: "SL", bg: "#e3f2fd", color: "#1565c0" },
  { initials: "MC", bg: "#fff8e1", color: "#e65100" },
  { initials: "PN", bg: "#fce4ec", color: "#880e4f" },
  { initials: "TB", bg: "#f3e5f5", color: "#6a1b9a" },
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
function scramble(el: HTMLElement, final: string) {
  let iter = 0;
  const interval = setInterval(() => {
    el.textContent = final.split("").map((ch, i) =>
      i < iter ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]
    ).join("");
    if (iter >= final.length) clearInterval(interval);
    iter += 0.4;
  }, 35);
}

export default function Hero() {
  const counterRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // bg counter
    if (counterRef.current) {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: 100, duration: 2.2, ease: "power2.inOut", delay: 0.3,
        onUpdate() { if (counterRef.current) counterRef.current.textContent = Math.round(obj.v) + "%"; },
      });
    }
    // scramble "convert" pill after hero fade-in
    const t = setTimeout(() => {
      if (pillRef.current) scramble(pillRef.current, "convert");
    }, 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      paddingTop: "calc(var(--nav-h) + 2rem)",
      paddingBottom: "4rem",
      overflow: "hidden",
      background: "#ffffff",
    }}>
      {/* Dotted grid */}
      <div className="dot-grid" style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 0%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 0%, transparent 100%)",
        opacity: 0.4,
      }} />

      {/* Lime glow */}
      <div style={{
        position: "absolute", top: "-80px", left: "50%", transform: "translateX(-50%)",
        width: "900px", height: "500px",
        background: "radial-gradient(ellipse, rgba(194,245,102,0.22) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      {/* Bg counter */}
      <div style={{
        position: "absolute", bottom: "-1rem", right: "-1rem",
        fontFamily: "var(--font-display)", fontWeight: 800,
        fontSize: "clamp(6rem, 20vw, 20rem)",
        letterSpacing: "-0.07em", lineHeight: 0.85,
        color: "rgba(13,14,18,0.035)",
        userSelect: "none", pointerEvents: "none",
      }}>
        <span ref={counterRef}>0%</span>
      </div>

      <div className="container" style={{
        position: "relative", zIndex: 1,
        display: "flex", flexDirection: "column",
        alignItems: "center", textAlign: "center",
        gap: "1.5rem",
      }}>

        {/* Badge */}
        <div className="hero-anim hero-anim-1">
          <span className="badge badge-fluo">
            <span className="badge-dot" />
            Available — 2 spots open in May
          </span>
        </div>

        {/* Headline */}
        <h1 className="hero-anim hero-anim-2" style={{
          fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
          maxWidth: "860px",
          lineHeight: 1.04,
          letterSpacing: "-0.04em",
          color: "var(--text)",
        }}>
          Landing pages that{" "}
          <em ref={pillRef} className="pill">convert</em>
          <br />for ambitious brands
        </h1>

        {/* Subtitle */}
        <p className="hero-anim hero-anim-3" style={{
          fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)",
          color: "var(--text-3)",
          maxWidth: "460px",
          lineHeight: 1.7,
          fontWeight: 400,
        }}>
          World-class landing pages in 14 days.
          Design-led, data-driven, engineered to convert visitors into customers.
        </p>

        {/* CTAs */}
        <div className="hero-anim hero-anim-4" style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", justifyContent: "center" }}>
          <a href="#contact" className="btn btn-dark" style={{ fontSize: "0.9rem", padding: "0.85rem 1.85rem" }}>
            Book a free call
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5h9M7.5 3l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#work" className="btn btn-outline" style={{ fontSize: "0.9rem", padding: "0.85rem 1.85rem" }}>
            See our work
          </a>
        </div>

        {/* Social proof pill */}
        <div className="hero-anim hero-anim-5" style={{
          display: "flex", alignItems: "center",
          gap: "1rem", flexWrap: "wrap", justifyContent: "center",
          padding: "0.75rem 1.5rem",
          background: "var(--bg-soft)",
          border: "1px solid var(--border)",
          borderRadius: "100px",
          boxShadow: "var(--sh-sm)",
        }}>
          <div className="avatar-stack">
            {avatars.map((a, i) => (
              <div key={i} className="av" style={{ background: a.bg, color: a.color, zIndex: avatars.length - i }}>
                {a.initials}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="11" height="11" viewBox="0 0 13 13" fill="#e1b400">
                  <path d="M6.5 1l1.3 4H12l-3.3 2.4 1.2 4L6.5 9 2.6 11.4l1.2-4L.5 5H5.2L6.5 1z"/>
                </svg>
              ))}
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-2)" }}>
              4.9/5 · 80+ clients
            </span>
          </div>
          <div style={{ width: 1, height: 20, background: "var(--border-md)" }} />
          {[{ n: "120+", l: "Projects" }, { n: "14d", l: "Delivery" }, { n: "3×", l: "Conversion lift" }].map(s => (
            <div key={s.n} style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.9rem", letterSpacing: "-0.02em" }}>{s.n}</span>
              <span style={{ fontSize: "0.72rem", color: "var(--text-3)", fontWeight: 500, alignSelf: "center" }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
