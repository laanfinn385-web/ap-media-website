"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_LIVE, type Reel } from "./tokens";
import { useLazyVideo } from "./useLazyVideo";

function WallCell({ reel, autoplay }: { reel: Reel; autoplay: boolean }) {
  const ref = useLazyVideo(autoplay);
  return (
    <video ref={ref} poster={reel.poster} autoPlay loop muted playsInline preload="auto">
      <source src={reel.src} type="video/mp4" />
    </video>
  );
}

// Full-bleed video backdrop confined to the hero's right panel: 2 columns of
// rounded cards drifting vertically, each column looping a 3-clip set.
export default function VideoWall() {
  const cols: Reel[][] = [HERO_LIVE.slice(0, 3), HERO_LIVE.slice(3, 6)];
  const wallRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = wallRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setActive(entries.some((e) => e.isIntersecting || e.intersectionRatio > 0));
      },
      { threshold: 0, rootMargin: "300px 0px" }
    );
    io.observe(el);
    const sweep = setInterval(() => {
      if (document.hidden) return;
      el.querySelectorAll("video").forEach((v) => {
        if (!v.paused) return;
        if (v.readyState === 0) {
          try {
            v.load();
          } catch {}
        }
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      });
    }, 4000);
    return () => {
      io.disconnect();
      clearInterval(sweep);
    };
  }, []);

  return (
    <div className="wall wall-panel" ref={wallRef} aria-hidden="true">
      {cols.map((set, c) => (
        <div key={c} className={"wall-col" + (c % 2 ? " rev" : "")}>
          <div className="wall-track">
            {[...set, ...set, ...set, ...set].map((clip, i) => (
              <div key={i} className="wall-card">
                <div className="wall-media">
                  <WallCell reel={clip} autoplay={active} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
