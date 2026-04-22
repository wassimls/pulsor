"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><path d="M14.5 11v7M11 14.5h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    tag: "Core", title: "Landing Pages",
    desc: "High-converting pages built for impact. Every pixel crafted to guide visitors toward action.", stat: "From $2,400",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2a8 8 0 100 16A8 8 0 0010 2z" stroke="currentColor" strokeWidth="1.5"/><path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    tag: "Growth", title: "Conversion Optimization",
    desc: "Data-driven audits and A/B testing that systematically increase your conversion rates.", stat: "+42% avg. lift",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 3h14v10H3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M7 17h6M10 13v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    tag: "Design", title: "Brand Identity",
    desc: "Visual systems that tell your story. Logos, color systems, and component libraries.", stat: "Full system",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 6h14M3 10h9M3 14h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="16" cy="14" r="2" fill="#c2f566"/></svg>,
    tag: "Content", title: "Copywriting",
    desc: "Persuasive, voice-matched copy that speaks to your audience and removes every friction point.", stat: "Included",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2l7 14H3L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M10 8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="10" cy="14" r="0.75" fill="currentColor"/></svg>,
    tag: "Performance", title: "Speed & SEO",
    desc: "Core Web Vitals in the green. SEO foundations that make sure your pages get found.", stat: "100 score",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.1 4.1l1.4 1.4M14.5 14.5l1.4 1.4M4.1 15.9l1.4-1.4M14.5 5.5l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    tag: "Ongoing", title: "Retainer & Iteration",
    desc: "Monthly partnership for continuous improvement. Test, learn, and optimize every sprint.", stat: "From $800/mo",
  },
];

export default function Services() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="services" style={{ padding: "6rem 0", background: "var(--bg-soft)" }}>
      <div className="container">

        {/* Header — left aligned like refs */}
        <div ref={titleRef} className="scroll-anim" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "3rem", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <p className="section-label" style={{ marginBottom: "0.75rem" }}>Services</p>
            <h2 style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)", maxWidth: "480px", lineHeight: 1.1 }}>
              Everything you need<br />to <em className="pill">dominate</em> online
            </h2>
          </div>
          <p style={{ color: "var(--text-3)", fontSize: "0.95rem", maxWidth: "340px", lineHeight: 1.7, alignSelf: "flex-end" }}>
            We handle the full stack — from brand strategy to live deployment.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="scroll-anim-children" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "var(--border)", border: "1px solid var(--border)", borderRadius: "1.25rem", overflow: "hidden" }}>
          {services.map((s, i) => (
            <div key={i} style={{
              padding: "1.75rem",
              background: "var(--bg)",
              transition: "background .2s ease",
              cursor: "default",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#fafff5")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--bg)")}
            >
              {/* Icon */}
              <div style={{
                width: 38, height: 38, borderRadius: "9px",
                background: "var(--bg-soft)", border: "1px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--text-2)", marginBottom: "1.1rem",
              }}>
                {s.icon}
              </div>
              {/* Title + stat */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.3 }}>{s.title}</h3>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "0.68rem", fontWeight: 700, background: "var(--fluo-bg)", color: "#3d6b00", border: "1px solid var(--fluo-border)", borderRadius: "100px", padding: "0.18rem 0.55rem", whiteSpace: "nowrap", flexShrink: 0 }}>{s.stat}</span>
              </div>
              <p style={{ fontSize: "0.845rem", color: "var(--text-3)", lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #services .container > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #services .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
