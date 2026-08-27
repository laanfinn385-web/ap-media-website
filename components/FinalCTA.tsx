"use client";

import Reveal from "./homepage-v2/Reveal";
import Arrow from "./shared/Arrow";
import { SPARK, HAIR, CAL } from "./homepage-v2/tokens";

export default function FinalCTA() {
  return (
    <section style={{ position: "relative", minHeight: "55vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 32px", overflow: "hidden", borderTop: `1px solid ${HAIR}`, background: "rgba(0,0,0,0.88)" }}>
      <div style={{ position: "relative", zIndex: 3, maxWidth: 780, textAlign: "center" }}>
        <Reveal delay={100}>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(40px,5.6vw,76px)",
              margin: "26px 0 0",
              color: "#FFFFFF",
            }}
          >
            Book a free
            <br />
            <span style={{ color: SPARK }}>intro call.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p style={{ fontSize: 18.5, lineHeight: 1.55, color: "rgba(255,255,255,0.66)", margin: "28px auto 0", maxWidth: 560 }}>
            No obligations. No sales pitch. We just look at whether it is a match together.
          </p>
        </Reveal>
        <Reveal delay={300} style={{ marginTop: 42 }}>
          <a
            href={CAL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 13,
              padding: "22px 46px",
              background: "#430074",
              color: "#F3F0EE",
              border: "1.5px solid #430074",
              borderRadius: 999,
              fontFamily: "inherit",
              fontSize: 19,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              textTransform: "uppercase",
              cursor: "pointer",
              textDecoration: "none",
              boxShadow: "0 18px 44px rgba(67,0,116,.2)",
              transition: "transform 240ms cubic-bezier(0.16,1,0.3,1), box-shadow 240ms ease, background 240ms ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.background = "#55098F";
              e.currentTarget.style.boxShadow = "0 26px 60px rgba(67,0,116,.28)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.background = "#430074";
              e.currentTarget.style.boxShadow = "0 18px 44px rgba(67,0,116,.2)";
            }}
          >
            Book a call
            <Arrow size={20} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
