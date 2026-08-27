"use client";

import Reveal from "./homepage-v2/Reveal";
import { INK, SPARK, MUTE } from "./homepage-v2/tokens";

const steps = [
  { n: "01", t: "Strategy call", d: "I dig into your offer, your ideal client and what you already have. Out of that comes a content direction that fits you." },
  { n: "02", t: "I build the machine", d: "Scripts, editing, captions, hooks, publishing schedule. You just send me the raw footage, and I do the rest." },
  { n: "03", t: "Visible every day", d: "I publish, track and adjust when needed. You watch the intakes come in and stick to coaching." },
];

export default function HowItWorks() {
  return (
    <section id="hoe-het-werkt" style={{ position: "relative", padding: "0 32px 130px" }}>
      <div style={{ maxWidth: "min(1500px,93vw)", margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", maxWidth: 660, margin: "0 auto 64px" }}>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(36px,4.6vw,60px)",
              margin: "22px 0 0",
              color: INK,
            }}
          >
            Three simple <span style={{ color: SPARK }}>steps.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(290px,100%),1fr))", gap: 24 }}>
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 130}>
              <div
                style={{ background: "#fff", border: "1px solid rgba(20,20,19,0.12)", borderRadius: 26, boxShadow: "0 4px 24px rgba(0,0,0,.04)", padding: "42px 36px 40px", height: "100%", transition: "border-color 400ms ease, transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms ease" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,49,49,.34)";
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 24px 48px rgba(0,0,0,.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(20,20,19,0.12)";
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,.04)";
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: SPARK, marginBottom: 26 }}>{s.n}</div>
                <h3 style={{ fontSize: 25, marginBottom: 14, fontWeight: 500, color: INK }}>{s.t}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.6, color: MUTE, margin: 0 }}>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
