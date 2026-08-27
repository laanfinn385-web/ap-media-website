import Image from "next/image";
import Reveal from "./homepage-v2/Reveal";
import Tick from "./shared/Tick";
import { SPARK, CREAM_LIGHT } from "./homepage-v2/tokens";

const blocks = [
  {
    t: "10 guaranteed intake calls in 60 days",
    s: "Or I keep working for free until it happens.",
    p: ["A written guarantee, not a promise in a sales call", "Content built to book calls, not to collect likes", "I carry the risk so you can judge me on results"],
    img: "/assets/wyg/wyg-calls.webp",
  },
  {
    t: "5 Reels per week, fully handled",
    s: "You just film. I do the rest.",
    p: ["Concept, script and hook written before you record", "Editing, captions and on-screen text in your own style", "Posting handled for you, 5 days per week"],
    img: "/assets/wyg/wyg-reels.webp",
  },
  {
    t: "I manage your inbox for you",
    s: "Leads get answered and booked without you lifting a finger.",
    p: ["Every DM followed up, not left to rot", "I turn qualified followers into booked calls", "You only show up once the call is in your calendar"],
    img: "/assets/wyg/wyg-inbox.webp",
  },
  {
    t: "A live dashboard on your content",
    s: "No guessing — just numbers.",
    p: ["See exactly what every post is doing", "Track views, followers and booked calls in one place", "Updated live, so you always know where you stand"],
    img: "/assets/wyg/wyg-dashboard.webp",
  },
  {
    t: "Personal video feedback every two weeks",
    s: "So every video you post is better than the last.",
    p: ["A live review of our content, not generic tips", "Concrete fixes on how to present our video's better", "Every cycle compounds — you get better on camera"],
    img: "/assets/wyg/wyg-feedback.webp",
  },
];

const LIGHT = "rgba(243,240,238,0.7)";
const LIGHT_HAIR = "rgba(243,240,238,0.16)";

export default function WhatYouGet() {
  return (
    <section style={{ position: "relative", padding: "100px 32px 160px", margin: "0 0 130px", background: "#141413", color: CREAM_LIGHT, overflow: "hidden" }}>
      <div style={{ position: "relative", zIndex: 2, maxWidth: "min(1560px,93vw)", margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", maxWidth: 820, margin: "0 auto 78px" }}>
          <h2
            style={{
              fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif",
              fontWeight: 400,
              letterSpacing: "-0.035em",
              fontSize: "clamp(44px,6vw,84px)",
              margin: "26px 0 26px",
              color: CREAM_LIGHT,
            }}
          >
            Everything in <span style={{ color: SPARK }}>one package.</span>
          </h2>
          <p style={{ fontSize: 21, lineHeight: 1.55, color: LIGHT, maxWidth: 620, margin: "0 auto" }}>
            No scattered freelancers, no tools you have to learn yourself. One person running your content from A to Z.
          </p>
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {blocks.map((b, i) => (
            <Reveal key={i} delay={60}>
              <div className="wyg-block" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))", gap: 56, alignItems: "center", padding: "52px 56px", borderRadius: 34, border: `1px solid ${LIGHT_HAIR}`, background: "rgba(243,240,238,0.045)" }}>
                <div style={{ order: i % 2 ? 2 : 1 }}>
                  <h3 style={{ fontSize: "clamp(27px,2.6vw,38px)", color: CREAM_LIGHT, lineHeight: 1.06, margin: 0, fontFamily: "var(--font-archivo-black), 'Sofia Sans', Arial, sans-serif", fontWeight: 400, letterSpacing: "-0.035em" }}>{b.t}</h3>
                  <p style={{ fontSize: 18, fontStyle: "italic", color: SPARK, margin: "18px 0 26px" }}>{b.s}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {b.p.map((t, j) => (
                      <div key={j} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                        <span style={{ marginTop: 4, flexShrink: 0 }}>
                          <Tick size={18} color={SPARK} />
                        </span>
                        <span style={{ fontSize: 17.5, lineHeight: 1.45, color: LIGHT }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ order: i % 2 ? 1 : 2, position: "relative", borderRadius: 22, overflow: "hidden", aspectRatio: "4 / 3" }}>
                  <Image src={b.img} alt="" fill sizes="(max-width: 700px) 90vw, 500px" style={{ objectFit: "cover" }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
