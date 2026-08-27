"use client";

import { useEffect, useRef } from "react";

// Content is visible by default (see .rv in globals.css); this only ADDS an
// entrance animation, so a missed observer callback costs motion, never legibility.
export default function Reveal({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let done = false;
    const arm = () => {
      if (done || !el.isConnected) return;
      done = true;
      el.classList.add("in");
    };
    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.94 && r.bottom > 0;
    };
    if (inView()) arm();
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.intersectionRatio > 0)) {
          arm();
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="rv" style={{ animationDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}
