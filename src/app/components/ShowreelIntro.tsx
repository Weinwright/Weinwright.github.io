"use client";

import { useRef, useState } from "react";
import styles from "../page.module.css";

export default function ShowreelIntro() {
  const [muted, setMuted] = useState(true);
  const [viewingReel, setViewingReel] = useState(false);
  const [loadingReel, setLoadingReel] = useState(true);
  const [overlayPhase, setOverlayPhase] = useState<"hidden" | "full" | "compact">("hidden");
  const showreelRef = useRef<HTMLVideoElement>(null);

  function handleVideoError() {
    setLoadingReel(false);
    setOverlayPhase("compact");
  }

  return (
    <section id="top" className={styles.showreelIntro} data-overlay={overlayPhase} aria-label="Showreel">
      <video
        ref={showreelRef}
        className={viewingReel ? styles.showreelVideoFull : styles.showreelVideo}
        autoPlay
        loop
        controls={viewingReel}
        muted={muted}
        playsInline
        onPlaying={() => setLoadingReel(false)}
        onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
        onTimeUpdate={({ currentTarget }) => {
          const { currentTime } = currentTarget;
          setOverlayPhase(currentTime < 0.8 ? "hidden" : currentTime < 4.5 ? "full" : "compact");
        }}
        onError={handleVideoError}
        poster="/media/posters/showreel.png"
        aria-label="Ekaterina Pushkina showreel"
      >
        <source src="/media/showreel-ekaterina-pushkina.mp4" type="video/mp4" onError={handleVideoError} />
      </video>
      {loadingReel && (
        <div className={styles.showreelLoadingScreen}>
          <div className={styles.showreelLoading} role="status">
            <span className={styles.showreelLoadingEyes} aria-hidden="true">
              <span /><span />
            </span>
            Just a second…
          </div>
        </div>
      )}
      {!viewingReel && (
        <button
          type="button"
          className={styles.showreelView}
          aria-label="View full showreel"
          onClick={() => {
            setViewingReel(true);
            void showreelRef.current?.play().catch(() => {});
          }}
        />
      )}
      <button
        type="button"
        className={styles.showreelSound}
        aria-label={muted ? "Unmute" : "Mute"}
        onClick={() => {
          const video = showreelRef.current;
          if (!video) return;

          video.muted = !video.muted;
          if (!video.muted && video.volume === 0) video.volume = 1;
          if (!video.muted && video.paused) {
            void video.play().catch(() => {
              video.muted = true;
            });
          }
        }}
      >
        <span>{muted ? "Unmute" : "Mute"}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z" />
          {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />}
        </svg>
      </button>
      {!viewingReel && <div className={styles.showreelOverlay}>
          <div className={styles.showreelTitle}>
          <span>Ekaterina Pushkina</span>
          <p>Showreel</p>
        </div>
          <a className={styles.showreelScroll} href="#portfolio" aria-label="Explore portfolio">
            <span>Explore portfolio</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      </div>}
    </section>
  );
}
