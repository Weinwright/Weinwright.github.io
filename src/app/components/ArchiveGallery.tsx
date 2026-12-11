"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { archiveItems } from "../caseStudies";
import LazyCardVideo from "./LazyCardVideo";
import styles from "../page.module.css";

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
        {archiveItems.map((item) => {
          const media = (
            <div className={styles.workImage}>
              {item.privatePreview ? (
                <div className={item.privatePreview === "systems" ? `${styles.privatePreview} ${styles.privatePreviewSystems}` : styles.privatePreview} aria-hidden="true">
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
