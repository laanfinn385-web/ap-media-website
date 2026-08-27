import Reveal from "./homepage-v2/Reveal";
import Tick from "./shared/Tick";
import { INK, SPARK, CREAM, WHISPER, HAIR } from "./homepage-v2/tokens";

const pain = [
  "You post when you have time — so basically never",
  "Views, but no enquiries",
  "Starting from scratch every month figuring out what to post",
  "Your best content disappears after 24 hours",
];
const gain = [
  "A system that publishes 5x per week",
  "Content built to create enquiries, not likes",
  "A content calendar fully planned out every week",
  "Every video keeps working as proof",
];

function Contrast() {
  return (
    <div style={{ maxWidth: "min(1500px,93vw)", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(330px,100%),1fr))", gap: 26 }}>
      <Reveal>
        <div style={{ padding: "46px 42px", borderRadius: 30, border: `1px solid ${HAIR}`, background: "#FCFBFA", height: "100%" }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: WHISPER, marginBottom: 26 }}>Without a system</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {pain.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={WHISPER} strokeWidth="2.4" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 5 }}>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
                <span style={{ fontSize: 16.5, lineHeight: 1.5, color: "rgba(20,20,19,0.52)" }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal delay={140}>
        <div style={{ padding: "46px 42px", borderRadius: 30, border: "1px solid rgba(255,49,49,0.26)", background: "linear-gradient(168deg,rgba(255,49,49,0.14),rgba(255,49,49,0.03))", height: "100%", position: "relative", overflow: "hidden" }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: SPARK, marginBottom: 26 }}>With A&amp;P Media</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {gain.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ marginTop: 4, flexShrink: 0 }}>
                  <Tick size={16} color={SPARK} />
                </span>
                <span style={{ fontSize: 16.5, lineHeight: 1.5, color: CREAM }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export default function ReelShowcase() {
  return (
    <section id="werk" style={{ position: "relative", padding: "38px 32px 130px", overflow: "hidden" }}>
      <div style={{ position: "relative", zIndex: 2, maxWidth: "min(1560px,93vw)", margin: "0 auto" }}>
        <Reveal style={{ marginBottom: 68, width: "100%" }}>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(38px,5vw,66px)",
              margin: "22px 0 0",
              color: INK,
            }}
          >
            Without a system vs
            <br />
            <span style={{ color: SPARK }}>with a system</span>
          </h2>
        </Reveal>
        <Contrast />
      </div>
    </section>
  );
}
