import Image from "next/image";
import Reveal from "./homepage-v2/Reveal";
import { INK, SPARK, MUTE, WHISPER, HAIR } from "./homepage-v2/tokens";

export default function AboutMe() {
  return (
    <section style={{ position: "relative", padding: "0 32px 130px", overflow: "hidden" }}>
      <div style={{ position: "relative", zIndex: 2, maxWidth: "min(1360px,90vw)", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 60, alignItems: "center" }}>
        <Reveal>
          <div style={{ position: "relative", borderRadius: 30, overflow: "hidden", border: `1px solid ${HAIR}`, boxShadow: "0 24px 48px rgba(0,0,0,0.1)", aspectRatio: "411 / 380" }}>
            <Image src="/assets/finn-portrait-v2.jpg" alt="Finn — A&P Media" fill sizes="(max-width: 700px) 90vw, 500px" style={{ objectFit: "cover" }} />
          </div>
        </Reveal>
        <Reveal delay={140}>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(34px,4.2vw,54px)",
              margin: "22px 0 24px",
              color: INK,
            }}
          >
            Hi, I am <span style={{ color: SPARK }}>Finn.</span>
          </h2>
          <p style={{ fontSize: 17.5, lineHeight: 1.65, color: MUTE, marginBottom: 18 }}>
            I am a 17-year-old entrepreneur from the Netherlands. I founded A&amp;P Media at 15-years-old when I was working with personal trainers in the area. Since then I&rsquo;ve expanded and shifted my focus on helping online fitness coaches worldwide.
          </p>
          <p style={{ fontSize: 17.5, lineHeight: 1.65, color: MUTE }}>
            I basically live in this space, it&rsquo;s all I do all day. All so I can deliver the best possible service to you. However, I understand that me being young can come with some scepticism. So that&rsquo;s why I guarantee ten booked calls in 60 days, or I&rsquo;ll work for free.
          </p>
          <div style={{ display: "flex", gap: 34, marginTop: 34, flexWrap: "wrap" }}>
            {[{ v: "1-on-1", l: "personal contact" }, { v: "≤4", l: "coaches per month" }].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: 30, fontWeight: 500, letterSpacing: "-0.03em", color: SPARK, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: 11.5, color: WHISPER, marginTop: 7, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
