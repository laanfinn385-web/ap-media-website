"use client";

import { useRef, useState } from "react";
import s from "./sprint.module.css";

// Starts playing muted on page load (browsers only allow silent autoplay).
// One click on the "Turn on sound" button restarts the video from the
// beginning with sound and shows the normal video controls.
export default function VslPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  function turnOnSound() {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    setSoundOn(true);
  }

  return (
    <div className={s.video}>
      <video
        ref={ref}
        className={s.videoEl}
        src="/assets/sprint/vsl.mp4"
        poster="/assets/sprint/vsl-poster.jpg"
        autoPlay
        muted
        loop={!soundOn}
        playsInline
        preload="auto"
        controls={soundOn}
      />
      {!soundOn && (
        <button type="button" className={s.soundBtn} onClick={turnOnSound} aria-label="Turn on sound">
          <span className={s.soundIcon} aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          </span>
          <span className={s.soundText}>
            Your video is playing
            <strong>Click to turn on sound</strong>
          </span>
        </button>
      )}
    </div>
  );
}
