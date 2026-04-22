"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  { n: "01", title: "Discovery Call", time: "Day 1",     desc: "We dive into your goals, audience, and competitors. Leave with a crystal-clear brief and success metrics defined.", out: "Project brief + strategy doc" },
  { n: "02", title: "Design Sprint",  time: "Days 2–5",  desc: "Wireframes first, then full-fidelity Figma mockups. Daily async updates, two revision rounds included.",           out: "Figma design file" },
  { n: "03", title: "Build & Animate",time: "Days 6–12", desc: "Every interaction and animation coded from scratch. GSAP, Next.js, pixel-perfect at every breakpoint.",           out: "Staging preview link" },
  { n: "04", title: "Launch",         time: "Day 14",    desc: "Final QA, performance audit, go-live. Full handoff docs and 30-day bug warranty included.",                        out: "Live site + handoff docs" },
];

export default function Process() {
  const leftRef = useScrollReveal<HTMLDivElement>();
  const stepsRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="process" style={{ padding: "6rem 0", background: "var(--bg-soft)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "5rem", alignItems: "start" }}>

          {/* Left */}
          <div ref={leftRef} className="scroll-anim" style={{ position: "sticky", top: "6rem" }}>
            <p className="section-label" style={{ marginBottom: "0.75rem" }}>Process</p>
            <h2 style={{ fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)", marginBottom: "1.25rem", lineHeight: 1.1 }}>
              From brief<br />to live in <em className="pill" style={{ fontSize: "0.9em" }}>14 days</em>
            </h2>
            <p style={{ color: "var(--text-3)", fontSize: "0.95rem", lineHeight: 1.75, maxWidth: "340px", marginBottom: "2rem" }}>
              A battle-tested process built for speed without sacrificing quality. No chaos, no missed deadlines.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2.5rem" }}>
              {["Async-first communication", "Daily progress updates", "2 revision rounds", "30-day post-launch support"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--fluo-bg)", border: "1px solid var(--fluo-border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="7" height="7" viewBox="0 0 7 7" fill="none"><path d="M1 3.5l1.5 1.5 3-3" stroke="#3d6b00" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-2)", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className="btn btn-dark" style={{ fontSize: "0.875rem" }}>Start a project →</a>
          </div>

          {/* Steps */}
          <div ref={stepsRef} className="scroll-anim-children" style={{ display: "flex", flexDirection: "column" }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "1.1rem" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: i === 0 ? "var(--text)" : "var(--bg)",
                    border: `1.5px solid ${i === 0 ? "var(--text)" : "var(--border-md)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.75rem",
                    color: i === 0 ? "#fff" : "var(--text-3)", flexShrink: 0,
                  }}>{s.n}</div>
                  {i < steps.length - 1 && (
                    <div style={{ width: 1, flex: 1, minHeight: "2rem", background: i === 0 ? "linear-gradient(to bottom, var(--text), var(--border))" : "var(--border)", margin: "0.35rem 0" }} />
                  )}
                </div>
                <div style={{ paddingBottom: i < steps.length - 1 ? "2rem" : 0, flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.02em" }}>{s.title}</h3>
                    <span className="badge badge-fluo" style={{ fontSize: "0.58rem" }}>{s.time}</span>
                  </div>
                  <p style={{ fontSize: "0.855rem", color: "var(--text-3)", lineHeight: 1.65, marginBottom: "0.55rem" }}>{s.desc}</p>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", padding: "0.24rem 0.6rem", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "6px", fontSize: "0.72rem", color: "var(--text-2)", fontFamily: "var(--font-display)", fontWeight: 500 }}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><rect x="0.5" y="0.5" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="0.8" opacity="0.5"/><rect x="4.5" y="0.5" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="0.8" opacity="0.5"/><rect x="0.5" y="4.5" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="0.8" opacity="0.5"/></svg>
                    {s.out}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #process .container > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
          #process .container > div > div:first-child { position: static !important; }
        }
      `}</style>
    </section>
  );
}
