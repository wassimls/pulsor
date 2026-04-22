"use client";
export default function Footer() {
  return (
    <footer style={{ padding: "3.5rem 0 2.5rem", borderTop: "1px solid var(--border)", background: "var(--bg)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ width: 28, height: 28, borderRadius: "7px", background: "var(--text)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1L11 10H1L6 1Z" fill="var(--fluo)"/></svg>
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", letterSpacing: "-0.03em", color: "var(--text)" }}>Vektor</span>
            </a>
            <p style={{ fontSize: "0.875rem", color: "var(--text-3)", lineHeight: 1.65, maxWidth: "240px" }}>
              World-class landing pages for ambitious brands. Design-led, data-driven, engineered to convert.
            </p>
          </div>
          {[
            { label: "Studio", links: ["Work", "Services", "Process", "About"] },
            { label: "Resources", links: ["Blog", "Case Studies", "Pricing", "FAQ"] },
            { label: "Legal", links: ["Privacy", "Terms", "Cookies", "Contact"] },
          ].map(col => (
            <div key={col.label}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: "1rem" }}>{col.label}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {col.links.map(l => (
                  <a key={l} href="#" style={{ fontSize: "0.875rem", color: "var(--text-2)", textDecoration: "none", fontWeight: 400, transition: "color .15s ease" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--text-2)")}>{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="sep" />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
          <span style={{ fontSize: "0.8rem", color: "var(--text-3)" }}>© 2025 Vektor Studio. All rights reserved.</span>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {[
              { label: "Twitter", d: "M18 4L12 11.5 19 20h-2.8L11 13 5.5 20H3l6.8-8L3 4h2.8L11 10.5 16.2 4H18z" },
              { label: "LinkedIn", d: "M6 9v10M6 6.5a.5.5 0 110-1 .5.5 0 010 1zM10 19v-5a2.5 2.5 0 015 0v5M10 12.5v6.5" },
            ].map(s => (
              <a key={s.label} href="#" aria-label={s.label} style={{
                width: 34, height: 34,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "var(--bg-soft)", border: "1px solid var(--border)",
                borderRadius: "8px", color: "var(--text-3)", textDecoration: "none",
                transition: "all .2s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--text)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "var(--text)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--bg-soft)"; e.currentTarget.style.color = "var(--text-3)"; e.currentTarget.style.borderColor = "var(--border)"; }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.d}/>
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child { grid-template-columns: 1fr 1fr !important; gap: 2rem !important; }
        }
        @media (max-width: 480px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
