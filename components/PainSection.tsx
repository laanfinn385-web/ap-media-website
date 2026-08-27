import Reveal from "./homepage-v2/Reveal";
import Eyebrow from "./shared/Eyebrow";
import { INK, SPARK, CREAM, HAIR } from "./homepage-v2/tokens";

const items = [
  { n: "01", t: "Posting content 5x per week", d: "Reels, carousels, captions, hooks." },
  { n: "02", t: "Following up on DMs and leads", d: "Reply within minutes. Every day. Weekends too." },
  { n: "03", t: "Building email flows", d: "Welcome sequence, nurture, win-back — written and tested" },
  { n: "04", t: "Funnels and automation", d: "Booking tool, qualification form, calendar integration, etc." },
];

export default function PainSection() {
  return (
    <section style={{ position: "relative", padding: "0 32px 130px" }}>
      <div style={{ maxWidth: "min(1500px,93vw)", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(330px,100%),1fr))", gap: 60, alignItems: "center" }}>
        <Reveal>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(34px,4.4vw,56px)",
              margin: "20px 0 0",
              lineHeight: 1.06,
              color: INK,
            }}
          >
            You&rsquo;re a great coach. But your calendar isn&rsquo;t <span style={{ color: SPARK }}>full.</span>
          </h2>
          <p style={{ fontSize: 17.5, lineHeight: 1.62, color: "#000000", margin: "28px 0 0", maxWidth: 500 }}>
            Not because your offer is bad. But because consistent content, lead follow-up and automated systems are things you don&rsquo;t have time for — and honestly, weren&rsquo;t trained for either.
          </p>
          <p style={{ fontSize: 17.5, lineHeight: 1.62, color: CREAM, margin: "22px 0 0" }}>
            That&rsquo;s exactly what this system was built for.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <div style={{ padding: "34px 32px", borderRadius: 30, border: `1px solid ${HAIR}`, background: "#FCFBFA", boxShadow: "0 24px 48px rgba(0,0,0,0.05)" }}>
            <div style={{ marginBottom: 8 }}>
              <Eyebrow color={INK} dot={SPARK}>What&rsquo;s taking all your attention right now</Eyebrow>
            </div>
            {items.map((s, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 18, alignItems: "start", padding: "22px 0", borderBottom: i < items.length - 1 ? `1px solid ${HAIR}` : "none" }}>
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", color: SPARK, marginTop: 3 }}>{s.n}</span>
                <div>
                  <h3 style={{ fontSize: 18, margin: 0, fontWeight: 500, color: INK }}>{s.t}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.5, color: "rgba(20,20,19,0.66)", margin: "6px 0 0" }}>{s.d}</p>
                </div>
                <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: SPARK, background: "rgba(255,49,49,0.09)", border: "1px solid rgba(255,49,49,0.18)", borderRadius: 99, padding: "6px 11px", whiteSpace: "nowrap", marginTop: 2 }}>
                  Costs hours
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
