import Reveal from "./homepage-v2/Reveal";
import Eyebrow from "./shared/Eyebrow";
import { INK, SPARK, MUTE, HAIR } from "./homepage-v2/tokens";

const GUARANTEE_DAYS = 60;
const SPOTS_LEFT = 4;
const TOTAL_SPOTS = 4;

export default function GuaranteeScarcity() {
  return (
    <section style={{ padding: "0 32px 130px" }}>
      <div style={{ maxWidth: "min(1500px,93vw)", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))", gap: 24 }}>
        <Reveal>
          <div style={{ padding: "48px 42px", borderRadius: 30, border: "1px solid rgba(255,49,49,0.26)", background: "linear-gradient(168deg,rgba(255,49,49,0.14),rgba(255,49,49,0.03))", height: "100%" }}>
            <Eyebrow color={INK} dot={SPARK}>My guarantee</Eyebrow>
            <h3 style={{ fontSize: "clamp(28px,3vw,40px)", margin: "22px 0 18px", fontWeight: 500, color: INK, lineHeight: 1.1 }}>
              No results in {GUARANTEE_DAYS} days?
              <br />
              <span style={{ color: SPARK }}>Then I keep working for free.</span>
            </h3>
            <p style={{ fontSize: 16.5, lineHeight: 1.6, color: MUTE, margin: 0 }}>
              It is that simple. I carry the risk, because I know what the system does. All you have to decide is that you want to be visible.
            </p>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <div style={{ padding: "48px 42px", borderRadius: 30, border: `1px solid ${HAIR}`, background: "#FCFBFA", height: "100%", display: "flex", flexDirection: "column" }}>
            <Eyebrow color={INK} dot={SPARK}>Limited capacity</Eyebrow>
            <h3 style={{ fontSize: "clamp(28px,3vw,40px)", margin: "22px 0 18px", fontWeight: 500, color: INK }}>
              Only <span style={{ color: SPARK }}>{SPOTS_LEFT}</span> spots.
            </h3>
            <p style={{ fontSize: 16.5, lineHeight: 1.6, color: MUTE, marginBottom: 32 }}>
              I take on four coaches a month at most, because every coach gets their own content direction and my full attention. Full is full.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
              {Array.from({ length: TOTAL_SPOTS }).map((_, i) => (
                <div key={i} style={{ flex: 1, height: 7, borderRadius: 99, background: i < SPOTS_LEFT ? SPARK : "rgba(20,20,19,0.12)" }} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
