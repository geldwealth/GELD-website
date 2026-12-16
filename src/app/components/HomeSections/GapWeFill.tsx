"use client";

import React from "react";
import Link from "next/link";
import styles from "./HomeSections.module.css";
import ScrollButton from "../ScrollButton/ScrollButton";
import { useReveal } from "./useReveal";

// The gap we fill: options most investors are never shown.
// Aastha's call (16 Dec 2026): show the 14.4% figure but never name the issuing group.
const OPTIONS = [
  {
    tag: "Private equity",
    title: "Get in before the IPO",
    text: "Invest early in companies like Zepto and Haldiram's, before they list. These deals are not available in the grey market.",
  },
  {
    tag: "Stock portfolios",
    title: "India's top fund managers, from ₹2.5 lakh",
    text: "Choose from 20 to 25 automated stock portfolios, each managed by a fund manager.",
  },
  {
    tag: "Fixed income",
    title: "Steady income with 14.4% secured returns",
    text: "From one of India's top conglomerates, well above a bank FD. We explain the risk and lock-in before you invest.",
  },
];

export default function GapWeFill({ ref, onScrollDown }: { ref?: React.RefObject<HTMLElement | null>; onScrollDown?: () => void }) {
  const { activeRef, isVisible } = useReveal(ref);
  return (
    <section ref={activeRef} className={`${styles.section} ${isVisible ? styles.revealed : ""}`}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.badge}>The gap we fill</span>
          <h2 className={styles.title}>
            Options nobody <em>told you about.</em>
          </h2>
          <p className={styles.lead}>
            Most people only ever see FDs, a few popular mutual funds and the policy their bank sells.
            We show you what serious investors already use, explain the risks plainly, and help you pick what fits.
          </p>
        </div>
        <div className={styles.options}>
          {OPTIONS.map((o) => (
            <div key={o.title} className={styles.option}>
              <span className={styles.optionTag}>{o.tag}</span>
              <h3 className={styles.optionTitle}>{o.title}</h3>
              <p className={styles.optionText}>{o.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.actions}>
          <Link href="/contact?intent=wealth-checkup" className={styles.btnPrimary}>See what you&apos;re missing</Link>
          <Link href="/products" className={styles.btnGhost}>All products</Link>
        </div>
      </div>
      {onScrollDown && (
        <div className={`${styles.scrollWrapper} scrollWrapperCentered`}>
          <ScrollButton onClick={onScrollDown} />
        </div>
      )}
    </section>
  );
}
