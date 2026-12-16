"use client";

import React from "react";
import Link from "next/link";
import styles from "./HomeSections.module.css";
import ScrollButton from "../ScrollButton/ScrollButton";
import { useReveal } from "./useReveal";

const STEPS = [
  { title: "Understand", text: "We start with your goals and timelines. What does your money need to do, and by when?" },
  { title: "Review", text: "We look at everything you own: overlaps, idle cash, costs, and gaps in health and life cover." },
  { title: "Plan", text: "One clear plan for your whole portfolio, with a reason for every part of it." },
  { title: "Stay with you", text: "We review it as your life and the markets change, so you are never guessing during a fall." },
];

export default function HowItWorks({ ref, onScrollDown }: { ref?: React.RefObject<HTMLElement | null>; onScrollDown?: () => void }) {
  const { activeRef, isVisible } = useReveal(ref);
  return (
    <section ref={activeRef} className={`${styles.section} ${styles.ivory} ${isVisible ? styles.revealed : ""}`}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.badge}>How it works</span>
          <h2 className={styles.title}>
            Plan your goals <em>in one call.</em>
          </h2>
          <p className={styles.lead}>
            No product pitch in the first meeting. Just your goals, what you already own, and a clear next step.
          </p>
        </div>
        <div className={styles.steps}>
          {STEPS.map((s, i) => (
            <div key={s.title} className={styles.step}>
              <span className={styles.stepNum}>0{i + 1}</span>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepText}>{s.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.actions}>
          <Link href="/contact?intent=wealth-checkup" className={styles.btnPrimary}>Book a Free Wealth Checkup</Link>
          <Link href="/fund-managers" className={styles.btnGhost}>Meet the fund managers</Link>
        </div>
      </div>
      {onScrollDown && (
        <div className={`${styles.scrollWrapper} scrollWrapperCentered`}>
          <ScrollButton onClick={onScrollDown} darkText={true} />
        </div>
      )}
    </section>
  );
}
