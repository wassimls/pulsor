"use client";

const clients = [
  "Notion", "Linear", "Framer", "Vercel", "Supabase",
  "Loom", "Figma", "Stripe", "Webflow", "Arc",
  "Raycast", "Resend", "Clerk", "Planetscale", "Retool",
];

function LogoChip({ name }: { name: string }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "0.45rem",
      padding: "0.4rem 1.1rem",
      border: "1px solid var(--border)",
      borderRadius: "100px",
      background: "var(--bg)",
      whiteSpace: "nowrap", flexShrink: 0,
    }}>
      <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(13,14,18,0.2)" }} />
      <span style={{ fontFamily: "var(--font-display)", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-2)", letterSpacing: "-0.01em" }}>
        {name}
      </span>
    </div>
  );
}

export default function Marquee() {
  const doubled = [...clients, ...clients];
  return (
    <div style={{
      background: "var(--bg-soft)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      padding: "2.25rem 0",
      position: "relative", overflow: "hidden",
    }}>
      {/* Label */}
      <p style={{
        textAlign: "center",
        fontFamily: "var(--font-display)", fontSize: "0.68rem", fontWeight: 600,
        letterSpacing: "0.1em", textTransform: "uppercase",
        color: "var(--text-3)", marginBottom: "1.25rem",
      }}>
        Trusted by teams at
      </p>

      {/* Fade masks */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "80px", background: "linear-gradient(to right, var(--bg-soft), transparent)", zIndex: 2, pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "80px", background: "linear-gradient(to left, var(--bg-soft), transparent)", zIndex: 2, pointerEvents: "none" }} />

      <div className="marquee-wrap">
        <div className="marquee-track">
          {doubled.map((n, i) => <LogoChip key={`a-${i}`} name={n} />)}
        </div>
      </div>
    </div>
  );
}
