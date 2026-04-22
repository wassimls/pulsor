"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  { title: "Luminary AI",     cat: "SaaS",    type: "Landing Page", color: "#7c6ddb", bg: "#f0eeff", result: "+68% signups",       year: "2025", desc: "Conversion-focused homepage for an AI writing platform. Launched in 10 days, immediate ROI." },
  { title: "Arcline Finance", cat: "Fintech", type: "Multi-page",   color: "#2563eb", bg: "#eff6ff", result: "−41% bounce rate",    year: "2025", desc: "Full website redesign for a Series B fintech. Built in 3 weeks, bounce rate dropped 41%." },
  { title: "Nomad OS",        cat: "App",     type: "Waitlist",     color: "#16a34a", bg: "#f0fdf4", result: "12k signups / 48h",   year: "2024", desc: "Viral launch page. Went semi-viral on X, 12k qualified signups in the first 48 hours." },
  { title: "Harvest Studio",  cat: "Agency",  type: "Portfolio",    color: "#db2777", bg: "#fdf2f8", result: "Awwwards featured",   year: "2024", desc: "Boutique creative agency portfolio with scroll-driven storytelling and custom cursor." },
  { title: "Vaultly",         cat: "SaaS",    type: "Waitlist",     color: "#d97706", bg: "#fffbeb", result: "8k pre-launch leads", year: "2025", desc: "Pre-launch waitlist that generated 8k qualified leads before the product shipped." },
  { title: "Forma Health",    cat: "Health",  type: "Multi-page",   color: "#0891b2", bg: "#ecfeff", result: "3× bookings",         year: "2025", desc: "Patient-facing website for a telehealth startup. A/B tested headline tripled bookings." },
];

function MockScreen({ color, accent, index }: { color: string; accent: string; index: number }) {
  return (
    <div style={{ height: "195px", position: "relative", overflow: "hidden", background: accent, flexShrink: 0 }}>
      {/* Abstract circles */}
      <div style={{ position: "absolute", width: "180px", height: "180px", borderRadius: "50%", background: color, opacity: 0.07, top: "-40px", right: "-40px" }} />
      <div style={{ position: "absolute", width: "100px", height: "100px", borderRadius: "50%", background: color, opacity: 0.06, bottom: "-20px", left: "30px" }} />

      {/* Browser chrome */}
      <div style={{
        position: "absolute", top: "0.85rem", left: "0.85rem", right: "0.85rem",
        background: "rgba(255,255,255,0.82)", backdropFilter: "blur(6px)",
        borderRadius: "7px", padding: "0.32rem 0.65rem",
        display: "flex", alignItems: "center", gap: "0.28rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
      }}>
        {["#ef4444","#f59e0b","#22c55e"].map(c => <div key={c} style={{ width: 6, height: 6, borderRadius: "50%", background: c, opacity: 0.9 }} />)}
        <div style={{ flex: 1, height: 5, background: "rgba(0,0,0,0.07)", borderRadius: "100px", marginLeft: "0.3rem" }} />
        <div style={{ width: "18%", height: 5, background: "rgba(0,0,0,0.05)", borderRadius: "100px" }} />
      </div>

      {/* Mock content bars */}
      <div style={{ position: "absolute", top: "3.2rem", left: "0.85rem", right: "0.85rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
        <div style={{ height: "10px", background: color, opacity: 0.18, borderRadius: "4px", width: "70%" }} />
        <div style={{ height: "7px", background: color, opacity: 0.10, borderRadius: "4px", width: "50%" }} />
        <div style={{ height: "7px", background: color, opacity: 0.08, borderRadius: "4px", width: "60%" }} />
        <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.3rem" }}>
          <div style={{ height: "22px", width: "70px", background: color, opacity: 0.75, borderRadius: "100px" }} />
          <div style={{ height: "22px", width: "55px", background: color, opacity: 0.12, borderRadius: "100px", border: `1px solid ${color}40` }} />
        </div>
      </div>

      {/* Big number */}
      <div style={{ position: "absolute", bottom: "-0.4rem", right: "0.7rem", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "5rem", letterSpacing: "-0.06em", lineHeight: 1, color, opacity: 0.1 }}>
        0{index + 1}
      </div>

      {/* Result badge */}
      <div style={{ position: "absolute", bottom: "0.8rem", left: "0.85rem", background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)", borderRadius: "100px", padding: "0.28rem 0.7rem", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.7rem", color, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", gap: "0.28rem" }}>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 6.5l2.5-5 2.5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        {projects[index].result}
      </div>
    </div>
  );
}

export default function Work() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="work" style={{ padding: "6rem 0", background: "var(--bg)" }}>
      <div className="container">
        <div ref={titleRef} className="scroll-anim" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "3rem", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <p className="section-label" style={{ marginBottom: "0.75rem" }}>Selected Work</p>
            <h2 style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)" }}>
              Projects that<br />moved the needle
            </h2>
          </div>
          <a href="#contact" className="btn btn-outline" style={{ alignSelf: "flex-end" }}>
            See all work →
          </a>
        </div>

        <div ref={gridRef} className="scroll-anim-children" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
          {projects.map((p, i) => (
            <div key={i} className="card work-card" style={{ overflow: "hidden", cursor: "pointer", display: "flex", flexDirection: "column" }}>
              {/* Screen with hover overlay */}
              <div style={{ position: "relative" }}>
                <MockScreen color={p.color} accent={p.bg} index={i} />
                <div className="work-card-overlay" style={{
                  position: "absolute", inset: 0,
                  background: `${p.color}ee`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  opacity: 0,
                  transition: "opacity 0.25s ease",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem", color: "#0d0e12" }}>
                    View project
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                </div>
              </div>
              <div style={{ padding: "1.2rem 1.35rem 1.4rem", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginBottom: "0.5rem" }}>
                  <span className="badge" style={{ fontSize: "0.6rem", borderColor: `${p.color}28`, color: p.color, background: `${p.color}0d` }}>{p.cat}</span>
                  <span className="badge" style={{ fontSize: "0.6rem" }}>{p.type}</span>
                  <span style={{ marginLeft: "auto", fontSize: "0.68rem", color: "var(--text-3)", fontFamily: "var(--font-display)", fontWeight: 500 }}>{p.year}</span>
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.35rem", letterSpacing: "-0.02em" }}>{p.title}</h3>
                <p style={{ fontSize: "0.83rem", color: "var(--text-3)", lineHeight: 1.6, flex: 1 }}>{p.desc}</p>
                <div style={{ marginTop: "0.9rem", display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.78rem", fontFamily: "var(--font-display)", fontWeight: 600, color: p.color }}>
                  View case study
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5h7M5.5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1000px) { #work .container > div:last-child { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 600px)  { #work .container > div:last-child { grid-template-columns: 1fr !important; } }
        .work-card:hover .work-card-overlay { opacity: 1 !important; }
      `}</style>
    </section>
  );
}
