"use client";

import Reveal from "./homepage-v2/Reveal";
import { INK, SPARK, MUTE, HAIR } from "./homepage-v2/tokens";

const who = [
  { t: "Coaches who already get results", d: "You have a working offer and happy clients. The only thing missing is enough people seeing you." },
  { t: "Coaches who hate posting", d: "You know content works. You just never get around to filming, editing and planning it every week." },
  { t: "Coaches who want calls, not followers", d: "You would trade ten thousand followers for ten booked intake calls. So would I." },
];

export default function WhoIsThisFor() {
  return (
    <section style={{ padding: "30px 32px" }}>
      <div style={{ maxWidth: "min(1500px,93vw)", margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 56px" }}>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(34px,4.2vw,56px)",
              margin: "22px 0 0",
              color: INK,
            }}
          >
            Built for <span style={{ color: SPARK }}>online coaches.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: 24 }}>
          {who.map((w, i) => (
            <Reveal key={i} delay={i * 120}>
              <div
                style={{ background: "#fff", border: `1px solid ${HAIR}`, borderRadius: 26, boxShadow: "0 4px 24px rgba(0,0,0,.04)", padding: "38px 34px", height: "100%", transition: "border-color 400ms ease, transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms ease" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,49,49,.34)";
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 24px 48px rgba(0,0,0,.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = HAIR;
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,.04)";
                }}
              >
                <h3 style={{ fontSize: 23, marginBottom: 14, fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif", fontWeight: 400, letterSpacing: "-0.035em", color: INK }}>{w.t}</h3>
                <p style={{ fontSize: 16.5, lineHeight: 1.6, color: MUTE, margin: 0 }}>{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
