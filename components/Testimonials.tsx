"use client";
import { useEffect, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  { quote: "Vektor delivered our landing page in 10 days and it absolutely crushed our old site. Conversion rate jumped from 1.8% to 6.4%. I was speechless.",                                                            name: "Alex Mercer",   title: "CEO, Luminary AI",         initials: "AM", color: "#7c6ddb", bg: "#f5f3ff" },
  { quote: "The attention to detail is insane. Every animation feels intentional, every line of copy hits. Our investors were commenting on the website before anything else.",                                            name: "Sophie Laurent", title: "Founder, Arcline Finance",  initials: "SL", color: "#3b82f6", bg: "#eff6ff" },
  { quote: "12k signups in 48 hours post-launch. The page went semi-viral on Twitter. Best investment we made in Q1. Would use Vektor every single time.",                                                               name: "Marcus Chen",   title: "Co-founder, Nomad OS",     initials: "MC", color: "#16a34a", bg: "#f0fdf4" },
  { quote: "We'd worked with 3 agencies before. Vektor is on another level. The process is smooth, the output is world-class, and they actually understand SaaS positioning.",                                           name: "Priya Nair",    title: "Head of Growth, Vaultly",  initials: "PN", color: "#d97706", bg: "#fffbeb" },
  { quote: "Patient bookings tripled in the first month. The copy work alone was worth the investment — they really understand our audience deeply.",                                                                      name: "Dr. Elise Roy", title: "CEO, Forma Health",        initials: "ER", color: "#0891b2", bg: "#ecfeff" },
];

export default function Testimonials() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const cardRef = useScrollReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" style={{ padding: "var(--section-py) 0", background: "var(--bg)" }}>
      <div className="container">
        <div ref={titleRef} className="scroll-anim" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "3.5rem", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <p className="section-label" style={{ marginBottom: "1rem" }}>Testimonials</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              Words from those<br />who&nbsp;<em className="pill">know</em>
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.7rem 1.2rem", background: "var(--bg-soft)", border: "1px solid var(--border)", borderRadius: "12px", boxShadow: "var(--sh-sm)" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="13" height="13" viewBox="0 0 13 13" fill="#e1b400">
                  <path d="M6.5 1l1.3 4H12l-3.3 2.4 1.2 4L6.5 9 2.6 11.4l1.2-4L.5 5H5.2L6.5 1z"/>
                </svg>
              ))}
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.05rem" }}>4.9</span>
            <span style={{ fontSize: "0.8rem", color: "var(--text-3)" }}>from 80+ reviews</span>
          </div>
        </div>

        {/* Featured quote */}
        <div ref={cardRef} className="scroll-anim" style={{ position: "relative", padding: "3rem 3.5rem 3rem", borderRadius: "1.75rem", background: t.bg, border: `1px solid ${t.color}20`, marginBottom: "1.25rem", transition: "background .4s ease, border-color .4s ease", boxShadow: "var(--sh-md)", overflow: "hidden" }}>
          {/* Decorative large quote mark */}
          <div style={{ position: "absolute", top: "1rem", right: "2.5rem", fontFamily: "Georgia, serif", fontSize: "10rem", lineHeight: 1, color: t.color, opacity: 0.07, pointerEvents: "none", userSelect: "none" }}>"</div>

          <div style={{ display: "flex", gap: "3px", marginBottom: "1.5rem" }}>
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="15" height="15" viewBox="0 0 13 13" fill="#e1b400">
                <path d="M6.5 1l1.3 4H12l-3.3 2.4 1.2 4L6.5 9 2.6 11.4l1.2-4L.5 5H5.2L6.5 1z"/>
              </svg>
            ))}
          </div>
          <blockquote style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 600, lineHeight: 1.4, letterSpacing: "-0.025em", color: "var(--text)", marginBottom: "2.25rem", maxWidth: "900px" }}>
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: t.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.85rem", flexShrink: 0 }}>{t.initials}</div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "-0.01em" }}>{t.name}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-3)", marginTop: "0.1rem" }}>{t.title}</div>
            </div>
          </div>
        </div>

        {/* Nav pills */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {testimonials.map((item, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.45rem 0.9rem", background: i === active ? "var(--bg-soft)" : "transparent", border: `1px solid ${i === active ? "var(--border-md)" : "var(--border)"}`, borderRadius: "100px", cursor: "pointer", transition: "all .2s ease" }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: item.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.58rem" }}>{item.initials}</div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.75rem", color: i === active ? "var(--text)" : "var(--text-3)", whiteSpace: "nowrap" }}>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
