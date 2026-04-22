"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Splash() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const byRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const fill = fillRef.current;
    const num = numRef.current;
    const line = lineRef.current;
    const name = nameRef.current;
    const by = byRef.current;
    if (!wrap || !fill || !num || !line || !name || !by) return;

    document.body.style.overflow = "hidden";

    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrap, {
          yPercent: -100,
          duration: 0.9,
          ease: "expo.inOut",
          onComplete: () => {
            document.body.style.overflow = "";
            setGone(true);
          },
        });
      },
    });

    tl.to(obj, {
      v: 100,
      duration: 2.0,
      ease: "power2.inOut",
      onUpdate() {
        const v = Math.round(obj.v);
        if (num) num.textContent = v + "%";
        if (fill) fill.style.width = v + "%";
      },
    })
      .fromTo(
        line,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.6, ease: "expo.out" },
        0
      )
      .fromTo(
        by,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.55, ease: "expo.out" },
        0.1
      )
      .fromTo(
        name,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" },
        0.2
      )
      .to({}, { duration: 0.35 });

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "var(--text)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      {/* dot grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* fluo glow */}
      <div
        style={{
          position: "absolute",
          width: "520px",
          height: "520px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(194,245,102,0.13) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          pointerEvents: "none",
        }}
      />

      {/* center block */}
      <div style={{ position: "relative", textAlign: "center" }}>
        <div
          ref={byRef}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--text-3)",
            marginBottom: "0.75rem",
            opacity: 0,
          }}
        >
          developed by
        </div>

        <div
          ref={nameRef}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 6vw, 4.5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            opacity: 0,
          }}
        >
          Wassim{" "}
          <span style={{ color: "var(--fluo)" }}>Laouissi</span>
        </div>
      </div>

      {/* bottom bar */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "2.5rem",
          right: "2.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "0.6rem",
          }}
        >
          <div
            ref={lineRef}
            style={{
              height: "1px",
              flex: 1,
              marginRight: "1.5rem",
              background:
                "linear-gradient(to right, var(--fluo), rgba(194,245,102,0.15))",
              transformOrigin: "left center",
            }}
          />
          <span
            ref={numRef}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "var(--fluo)",
              minWidth: "2.8rem",
              textAlign: "right",
            }}
          >
            0%
          </span>
        </div>

        <div
          ref={barRef}
          style={{
            width: "100%",
            height: "2px",
            background: "rgba(255,255,255,0.08)",
            borderRadius: "2px",
            overflow: "hidden",
          }}
        >
          <div
            ref={fillRef}
            style={{
              height: "100%",
              width: "0%",
              background:
                "linear-gradient(to right, var(--fluo-dark), var(--fluo))",
              borderRadius: "2px",
              boxShadow: "0 0 12px rgba(194,245,102,0.5)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
