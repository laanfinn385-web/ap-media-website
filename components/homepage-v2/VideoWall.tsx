"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_LIVE, type Reel } from "./tokens";

// Autoplaying muted loop. Native autoplay does the work; the observer only
// pauses fully-offscreen clips and re-kicks playback when they return.
function useLazyVideo(autoplay: boolean) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;

    const kick = () => {
      if (!autoplay || !v.isConnected) return;
      if (!v.paused) return;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };

    if (!autoplay) v.pause();
    else kick();

    v.addEventListener("loadeddata", kick);
    v.addEventListener("canplay", kick);

    // Browsers pause background videos on their own once several are decoding
    // at once. Resume on the pause event, with backoff so a genuinely blocked
    // video can't spin.
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const onPause = () => {
      if (!autoplay || tries > 60) return;
      tries++;
      clearTimeout(timer);
      timer = setTimeout(kick, 350);
    };
    const onPlaying = () => {
      tries = 0;
    };
    v.addEventListener("pause", onPause);
    v.addEventListener("playing", onPlaying);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting || e.intersectionRatio > 0);
        if (visible) kick();
        else if (!v.paused) v.pause();
      },
      { threshold: 0, rootMargin: "200px 0px" }
    );
    io.observe(v);

    // some browsers drop muted autoplay until the first interaction
    window.addEventListener("pointerdown", kick, { passive: true });

    return () => {
      io.disconnect();
      clearTimeout(timer);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("loadeddata", kick);
      v.removeEventListener("canplay", kick);
      window.removeEventListener("pointerdown", kick);
    };
  }, [autoplay]);

  return ref;
}

function WallCell({ reel, autoplay }: { reel: Reel; autoplay: boolean }) {
  const ref = useLazyVideo(autoplay);
  return (
    <video ref={ref} poster={reel.poster} autoPlay loop muted playsInline preload="auto">
      <source src={reel.src} type="video/mp4" />
    </video>
  );
}

// Full-bleed video backdrop confined to the hero's right panel: 2 columns of
// rounded cards drifting vertically, each column looping a 2-clip pair.
export default function VideoWall() {
  const cols: [Reel, Reel][] = [
    [HERO_LIVE[0], HERO_LIVE[1]],
    [HERO_LIVE[2], HERO_LIVE[3]],
  ];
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
      {cols.map((pair, c) => (
        <div key={c} className={"wall-col" + (c % 2 ? " rev" : "")}>
          <div className="wall-track">
            {[...pair, ...pair, ...pair, ...pair].map((clip, i) => (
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
