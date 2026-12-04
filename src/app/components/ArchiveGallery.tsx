"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LazyCardVideo from "./LazyCardVideo";
import styles from "../page.module.css";

type ArchiveItem = {
  href: string;
  label: string;
  description: string;
  poster?: string;
  video?: string;
  privatePreview?: "rover" | "systems";
};

const privateSiteUrl = (process.env.NEXT_PUBLIC_PRIVATE_SITE_URL ?? "https://private.epushkina.com").replace(/\/$/, "");

const archiveItems: ArchiveItem[] = [
  { href: "/oss4ai", poster: "/media/posters/agents-together.jpg", video: "/media/card-previews/oss4ai.mp4", label: "OSS4AI", description: "Editorial strategy & motion systems" },
  { href: `${privateSiteUrl}/yandex-rover/`, video: "/media/card-previews/yandex-rover.mp4", privatePreview: "rover", label: "Private case study", description: "Visual direction & AI-assisted production" },
  { href: "/claude", poster: "/media/covers/claude.png", video: "/media/card-previews/claude.mp4", label: "Claude", description: "Concept development, UI animation & sound design" },
  { href: "/lucid-bots", poster: "/media/covers/lucid-bots.png", video: "/media/card-previews/lucid-bots.mp4", label: "Lucid Bots", description: "Product storytelling & motion design" },
  { href: `${privateSiteUrl}/how/`, video: "/media/card-previews/how-private.mp4", privatePreview: "systems", label: "Private case study", description: "Art direction & AI-assisted animation" },
  { href: "/seattle-startup-summit", poster: "/media/covers/seattle.png", video: "/media/card-previews/seattle-startup-summit.mp4", label: "Seattle Startup Summit", description: "Art direction, brand identity & motion design" },
  { href: "/heygen", poster: "/media/heygen/poster.png", video: "/media/card-previews/heygen.mp4", label: "HeyGen Creator Campaign", description: "Creator-led social campaign" },
  { href: "/how-do-we-see", poster: "/media/covers/how-do-we-see.jpg", video: "/media/card-previews/how-do-we-see.mp4", label: "How Do We See?", description: "Explainer animation" },
  { href: "/double-slit-experiment", poster: "/media/covers/double-slit.jpg", video: "/media/card-previews/double-slit.mp4", label: "Double-Slit Experiment", description: "Explainer animation" },
  { href: "/logo-animation-summit-invest", poster: "/media/covers/summit-invest.png", video: "/media/card-previews/summit-invest.mp4", label: "SummitInvest", description: "Logo design, animation & sound design" },
  { href: "/animated-character", poster: "/media/covers/animated-character.jpg", video: "/media/card-previews/animated-character.mp4", label: "Animated Character Study", description: "Character animation" },
  { href: "/sony-music-entertainment", poster: "/media/covers/sony.png", video: "/media/card-previews/sony.mp4", label: "Sony Music Entertainment", description: "Motion design for music promos" },
];

function GridIcon({ dense = false }: { dense?: boolean }) {
  const cells = dense ? 3 : 2;
  const size = dense ? 3.5 : 6;
  const gap = dense ? 1.75 : 2;

  return (
    <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
      {Array.from({ length: cells * cells }, (_, index) => {
        const column = index % cells;
        const row = Math.floor(index / cells);
        return <rect key={index} x={column * (size + gap)} y={row * (size + gap)} width={size} height={size} rx={dense ? .5 : 1} fill="currentColor" />;
      })}
    </svg>
  );
}

function CardCaption({ title, description }: { title: string; description: string }) {
  return (
    <div className={styles.cardCaption}>
      <h3>{title}</h3>
      <p title={description}>{description}</p>
    </div>
  );
}

export default function ArchiveGallery() {
  const [columns, setColumns] = useState(2);
  const gridStyle = { "--archive-columns": columns } as CSSProperties;

  return (
    <section id="selected-work" className={`${styles.section} ${styles.selectedWork}`}>
      <div className={styles.archiveToolbar}>
        <h2 className={styles.sectionLabel}>Works</h2>
        <div className={styles.archiveControls}>
          <GridIcon />
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={columns}
            onChange={(event) => setColumns(Number(event.target.value))}
            aria-label="Archive column count"
          />
          <GridIcon dense />
        </div>
      </div>
      <div className={styles.workGrid} style={gridStyle}>
        <article className={styles.workCard}>
          <div className={styles.showreelCard}>
            <video
              className={styles.showreelVideo}
              controls
              playsInline
              preload="metadata"
              poster="/media/posters/showreel.png"
              aria-label="Ekaterina Pushkina showreel"
            >
              <source src="/media/showreel-ekaterina-pushkina.mp4" type="video/mp4" />
            </video>
          </div>
          <CardCaption title="Showreel" description="Motion design & animation" />
        </article>
        {archiveItems.map((item) => {
          const media = (
            <div className={styles.workImage}>
              {item.privatePreview ? (
                <div className={`${styles.privatePreview} ${item.privatePreview === "rover" ? styles.privatePreviewRover : styles.privatePreviewSystems}`} aria-hidden="true">
                  <span />
                </div>
              ) : item.poster ? (
                <Image src={item.poster} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" />
              ) : null}
              {item.video ? (
                <LazyCardVideo
                  className={styles.cardVideo}
                  readyClassName={styles.cardVideoReady}
                  src={item.video}
                />
              ) : null}
              {item.privatePreview ? (
                <span className={styles.privateLock} aria-hidden="true">
                  <svg viewBox="0 0 20 24">
                    <path d="M5 10V7a5 5 0 0 1 10 0v3M3 10h14v11H3z" />
                  </svg>
                </span>
              ) : null}
            </div>
          );

          const caption = <CardCaption title={item.label} description={item.description} />;

          return item.privatePreview ? (
            <a key={item.href} href={item.href} className={styles.workCard}>
              {media}
              {caption}
            </a>
          ) : (
            <Link key={item.href} href={item.href} className={styles.workCard}>
              {media}
              {caption}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
