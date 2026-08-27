"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_LIVE, type Reel } from "./tokens";
import { useLazyVideo } from "./useLazyVideo";

function StripCell({ reel, autoplay }: { reel: Reel; autoplay: boolean }) {
  const ref = useLazyVideo(autoplay);
  return (
    <video ref={ref} poster={reel.poster} autoPlay loop muted playsInline preload="auto">
      <source src={reel.src} type="video/mp4" />
    </video>
  );
}

// Mobile-only companion to the desktop VideoWall: the same clips, but as one
// horizontally-drifting row sitting under the hero copy instead of a hidden panel.
export default function MobileReelStrip() {
  const clips = [...HERO_LIVE, ...HERO_LIVE];
  const stripRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setActive(entries.some((e) => e.isIntersecting || e.intersectionRatio > 0));
      },
      { threshold: 0, rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="hero-mobile-strip" ref={stripRef} aria-hidden="true">
      <div className="hstrip-track">
        {clips.map((clip, i) => (
          <div key={i} className="hstrip-card">
            <StripCell reel={clip} autoplay={active} />
          </div>
        ))}
      </div>
    </div>
  );
}
