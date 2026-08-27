"use client";

import Reveal from "./homepage-v2/Reveal";
import { INK, SPARK, WHISPER, HAIR } from "./homepage-v2/tokens";

const reviews = [
  { quote: "I could just record a raw video, send it over, get it back fully edited in my style and the results speak for themselves.", name: "Yoeri", role: "Owner Fit By Yoeri", initials: "Y" },
  { quote: "We are happy with the collaboration with this marketing company. The communication was pleasant and professional.", name: "Umit U.", role: "Online fitness coach", initials: "UU" },
];

export default function Reviews() {
  return (
    <section style={{ padding: "0 32px 130px" }}>
      <div style={{ maxWidth: "min(1500px,93vw)", margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 60px" }}>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(36px,4.4vw,58px)",
              margin: "22px 0 0",
              color: INK,
            }}
          >
            Results from <span style={{ color: SPARK }}>real coaches.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(330px,100%),1fr))", gap: 24 }}>
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 130}>
              <article
                style={{ background: "#fff", border: `1px solid ${HAIR}`, borderRadius: 26, boxShadow: "0 4px 24px rgba(0,0,0,.04)", padding: "40px 38px", display: "flex", flexDirection: "column", gap: 26, height: "100%", transition: "border-color 400ms ease, transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms ease" }}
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
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 52, lineHeight: 0.6, color: "rgba(20,20,19,0.2)", fontFamily: "Georgia,serif", fontWeight: 700 }}>&ldquo;</span>
                  <span style={{ display: "inline-flex", gap: 3 }}>
                    {[0, 1, 2, 3, 4].map((s) => (
                      <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={SPARK}>
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
                      </svg>
                    ))}
                  </span>
                </div>
                <p style={{ fontSize: 17.5, lineHeight: 1.6, flex: 1, margin: 0, color: INK }}>{r.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 15, paddingTop: 22, borderTop: `1px solid ${HAIR}` }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,rgba(255,49,49,0.22),rgba(255,49,49,0.14))", border: `1px solid ${HAIR}`, color: INK, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, letterSpacing: "0.04em", flexShrink: 0 }}>
                    {r.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: INK }}>{r.name}</div>
                    <div style={{ fontSize: 13, color: WHISPER, whiteSpace: "nowrap" }}>{r.role}</div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
