"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function CTA() {
  const innerRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contact" style={{ padding: "var(--section-py) 0", background: "var(--bg-soft)" }}>
      <div className="container">
        <div style={{ position: "relative", borderRadius: "2rem", background: "var(--text)", padding: "5rem 3rem", textAlign: "center", overflow: "hidden" }}>
          {/* Fluo glow */}
          <div style={{ position: "absolute", top: "-120px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", background: "radial-gradient(ellipse, rgba(194,245,102,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />
          {/* Dot grid */}
          <div className="dot-grid" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.07 }} />
          {/* Rotating rings */}
          <div style={{ position: "absolute", width: "360px", height: "360px", border: "1px solid rgba(194,245,102,0.12)", borderRadius: "50%", top: "50%", left: "50%", animation: "spin-ring 25s linear infinite", pointerEvents: "none", animationFillMode: "both" }} />
          <div style={{ position: "absolute", width: "520px", height: "520px", border: "1px solid rgba(194,245,102,0.06)", borderRadius: "50%", top: "50%", left: "50%", animation: "spin-ring 40s linear infinite reverse", pointerEvents: "none", animationFillMode: "both" }} />

          <div ref={innerRef} className="scroll-anim-children" style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
            <span className="badge badge-fluo">
              <span className="badge-dot" />
              2 spots open — May 2025
            </span>

            <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", color: "#fff", maxWidth: "680px", lineHeight: 1.05 }}>
              Ready to build something{" "}
              <em className="pill" style={{ fontSize: "0.9em" }}>exceptional?</em>
            </h2>

            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.1rem", maxWidth: "460px", lineHeight: 1.7 }}>
              Book a free 30-minute discovery call. We&apos;ll audit your current page and map out exactly what a world-class redesign looks like.
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href="mailto:hello@vektor.studio" className="btn btn-fluo" style={{ fontSize: "0.95rem", padding: "0.9rem 2rem" }}>
                Book a free call
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="mailto:hello@vektor.studio" className="btn" style={{ background: "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)", fontSize: "0.95rem", padding: "0.9rem 2rem" }}>
                Send an email
              </a>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap" }}>
              {[
                { icon: <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v5l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/></svg>, t: "Response in 24h" },
                { icon: <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="2" y="5" width="8" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.2"/><path d="M4 5V3.5a2 2 0 014 0V5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>, t: "NDA on request" },
                { icon: <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>, t: "No hidden fees" },
              ].map(x => (
                <div key={x.t} style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.38)", display: "flex", gap: "0.45rem", alignItems: "center" }}>
                  <span style={{ color: "rgba(255,255,255,0.3)" }}>{x.icon}</span><span>{x.t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
