"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { numeric: 120, suffix: "+", label: "Projects delivered" },
  { numeric: 14,  suffix: "d", label: "Avg. delivery time" },
  { numeric: 3,   suffix: "×", label: "Avg. conversion lift" },
  { numeric: 4.9, suffix: "",  label: "Client satisfaction", decimal: true },
  { numeric: 30,  suffix: "d", label: "Bug warranty" },
];

function CountUp({ target, suffix, decimal }: { target: number; suffix: string; decimal?: boolean }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return;
      started.current = true;
      obs.disconnect();
      const duration = 1600;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        setVal(decimal ? Math.round(ease * target * 10) / 10 : Math.round(ease * target));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, decimal]);

  return (
    <span ref={ref}>
      {decimal ? val.toFixed(1) : val}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section style={{ position: "relative", width: "100%", padding: "5rem 0", background: "var(--text)", overflow: "hidden" }}>
      <div className="dot-grid" style={{ position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none" }} />

      <div className="container">
        <div className="stats-row" style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "2.5rem" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", flex: 1, minWidth: "120px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.8rem, 4.5vw, 5rem)", letterSpacing: "-0.05em", lineHeight: 1, color: "var(--fluo)" }}>
                  <CountUp target={s.numeric} suffix={s.suffix} decimal={s.decimal} />
                </span>
                <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.02em", whiteSpace: "nowrap", textAlign: "center" }}>
                  {s.label}
                </span>
              </div>
              {i < stats.length - 1 && (
                <div className="stats-sep" style={{ width: "1px", height: "44px", background: "rgba(255,255,255,0.08)", flexShrink: 0 }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .stats-sep { display: none !important; }
          .stats-row { flex-direction: column !important; align-items: center !important; }
        }
      `}</style>
    </section>
  );
}
