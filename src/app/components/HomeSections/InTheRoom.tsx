"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HomeSections.module.css";
import ScrollButton from "../ScrollButton/ScrollButton";
import { useReveal } from "./useReveal";
import { eventReels, leaderPhotos } from "../../data/events";

export default function InTheRoom({
  ref,
  onScrollDown,
  showAllLink = true,
}: {
  ref?: React.RefObject<HTMLElement | null>;
  onScrollDown?: () => void;
  showAllLink?: boolean;
}) {
  const { activeRef, isVisible } = useReveal(ref);
  return (
    <section ref={activeRef} className={`${styles.section} ${isVisible ? styles.revealed : ""}`}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.badge}>GELD in the room</span>
          <h2 className={styles.title}>
            Where the market&apos;s best <em>think out loud.</em>
          </h2>
          <p className={styles.lead}>
            We spend our weekends at industry events and with fund managers, so we can bring the useful parts back to you.
          </p>
        </div>

        <div className={styles.eventsGrid}>
          {eventReels.map((r) => (
            <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className={styles.reel}>
              <Image src={r.cover} alt={r.title} fill sizes="(max-width: 560px) 50vw, 25vw" className={styles.reelImg} style={r.focus ? { objectPosition: r.focus } : undefined} />
              <span className={styles.reelShade} />
              <span className={styles.reelPlay} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5" /></svg>
              </span>
              <span className={styles.reelText}>
                <span className={styles.reelDate}>{r.date}</span>
                <h3 className={styles.reelTitle}>{r.title}</h3>
                <p className={styles.reelCaption}>{r.caption}</p>
                <span className={styles.reelWatch}>Watch on Instagram →</span>
              </span>
            </a>
          ))}

          <div className={styles.photos}>
            {leaderPhotos.map((p) => (
              <figure key={p.src} className={styles.photo}>
                <Image src={p.src} alt={`Anil Jha with ${p.name}`} fill sizes="(max-width: 560px) 100vw, 25vw" className={styles.photoImg} />
                <figcaption className={styles.photoCap}>
                  <strong>With {p.name}</strong>
                  {p.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p className={styles.note}>Photos from industry events. Their presence does not imply an endorsement of GELD.</p>

        {showAllLink && (
          <div className={styles.actions}>
            <Link href="/events" className={styles.btnGhost}>See all events</Link>
          </div>
        )}
      </div>
      {onScrollDown && (
        <div className={`${styles.scrollWrapper} scrollWrapperCentered`}>
          <ScrollButton onClick={onScrollDown} />
        </div>
      )}
    </section>
  );
}
