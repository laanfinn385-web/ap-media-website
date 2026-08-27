"use client";

import { useEffect, useRef } from "react";

// Autoplaying muted loop. Native autoplay does the work; the observer only
// pauses fully-offscreen clips and re-kicks playback when they return.
export function useLazyVideo(autoplay: boolean) {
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
