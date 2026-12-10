"use client";

import { useRef, useState } from "react";
import styles from "../page.module.css";

export default function ShowreelIntro() {
  const [muted, setMuted] = useState(true);
  const [viewingReel, setViewingReel] = useState(false);
  const showreelRef = useRef<HTMLVideoElement>(null);

  return (
    <section id="top" className={styles.showreelIntro} aria-label="Showreel">
      <video
        ref={showreelRef}
        className={viewingReel ? styles.showreelVideoFull : styles.showreelVideo}
        autoPlay
        loop
        muted={muted}
        playsInline
        poster="/media/posters/showreel.png"
        aria-label="Ekaterina Pushkina showreel"
      >
        <source src="/media/showreel-ekaterina-pushkina.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        className={styles.showreelView}
        aria-label={viewingReel ? "Return to showreel cover" : "View full showreel"}
        onClick={() => {
          setViewingReel(!viewingReel);
          void showreelRef.current?.play().catch(() => {});
        }}
      />
      <button
        type="button"
        className={styles.showreelSound}
        onClick={() => {
          const video = showreelRef.current;
          if (!video) return;

          video.muted = !video.muted;
          setMuted(video.muted);
          if (!video.muted && video.paused) {
            void video.play().catch(() => {
              video.muted = true;
              setMuted(true);
            });
          }
        }}
      >
        {muted ? "Unmute" : "Mute"}
      </button>
      {!viewingReel && <div className={styles.showreelOverlay}>
        <div className={styles.showreelTitle}>
          <span>Ekaterina Pushkina</span>
          <p>Showreel</p>
        </div>
        <a className={styles.showreelScroll} href="#portfolio">
          Explore portfolio
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      </div>}
    </section>
  );
}
