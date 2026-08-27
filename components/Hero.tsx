"use client";

import Arrow from "./shared/Arrow";
import VideoWall from "./homepage-v2/VideoWall";
import MobileReelStrip from "./homepage-v2/MobileReelStrip";
import { INK, SPARK, MUTE, HAIR, CAL } from "./homepage-v2/tokens";

export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{
        position: "relative",
        minHeight: "78vh",
        display: "flex",
        alignItems: "center",
        padding: "128px 32px 72px",
        overflow: "hidden",
      }}
    >
      <VideoWall />

      <div style={{ position: "relative", zIndex: 3, width: "100%", maxWidth: "min(1560px,93vw)", margin: "0 auto" }}>
        <div className="hero-copy" style={{ textAlign: "left" }}>
          <h1
            className="hero-h1 rise"
            style={{
              animationDelay: "180ms",
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(46px,6vw,86px)",
              margin: 0,
              lineHeight: 0.98,
              color: INK,
            }}
          >
            From invisible
            <br />
            to <span style={{ color: SPARK }}>fully booked.</span>
          </h1>

          <p
            className="rise"
            style={{ animationDelay: "300ms", fontSize: "clamp(17px,1.4vw,20px)", lineHeight: 1.55, color: MUTE, margin: "30px 0 0", maxWidth: 520 }}
          >
            I create, edit and publish the content that pulls your ideal client toward you. You coach — I fill the calendar.
          </p>

          <div className="rise" style={{ animationDelay: "520ms", display: "flex", margin: "18px 0 0" }}>
            <p
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                margin: 0,
                padding: "11px 20px",
                borderRadius: 99,
                border: `1px solid ${HAIR}`,
                background: "rgba(252,251,250,0.86)",
                backdropFilter: "blur(10px)",
                fontSize: 15,
                lineHeight: 1.35,
                color: INK,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={SPARK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Guaranteed 10 intakes in 60 days, or I keep working for free.
            </p>
          </div>

          <div className="rise" style={{ animationDelay: "420ms", display: "flex", gap: 16, flexWrap: "wrap", margin: "30px 0 0" }}>
            <a
              href={CAL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 13,
                width: 305,
                justifyContent: "center",
                padding: "19px 38px",
                background: "#430074",
                color: "#F3F0EE",
                border: "1.5px solid #430074",
                borderRadius: 999,
                fontFamily: "inherit",
                fontSize: 17,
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
              <Arrow size={19} />
            </a>
          </div>

          <MobileReelStrip />
        </div>
      </div>
    </section>
  );
}
