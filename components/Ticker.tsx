import { SPARK, HAIR } from "./homepage-v2/tokens";

const items = ["Zero ad spend", "Fully managed", "≤4 spots a month", "Results or I keep working for free", "Daily publishing"];

// 4 copies per group so one group is always wider than the viewport.
const groupItems = [...items, ...items, ...items, ...items];

function TickerGroup({ hide }: { hide?: boolean }) {
  return (
    <div aria-hidden={hide} style={{ display: "flex", gap: 56, flexShrink: 0, paddingRight: 56 }}>
      {groupItems.map((t, i) => (
        <span
          key={i}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(20,20,19,0.55)",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: SPARK, display: "inline-block", flexShrink: 0 }} />
          {t}
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div style={{ borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`, padding: "20px 0", overflow: "hidden", background: "#FCFBFA" }}>
      <div style={{ display: "flex", animation: "ticker-scroll 46s linear infinite" }}>
        <TickerGroup />
        <TickerGroup hide />
      </div>
    </div>
  );
}
