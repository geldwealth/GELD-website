"use client";

import React from "react";
import Link from "next/link";
import styles from "./HomeSections.module.css";
import ScrollButton from "../ScrollButton/ScrollButton";
import { useReveal } from "./useReveal";

// The gap we fill: options most investors are never shown.
// Keep product names and return figures out of this copy.
const OPTIONS = [
  {
    tag: "Fixed income",
    title: "Steady income from a group you already trust",
    text: "A fixed-income option from one of India's best-known business houses, paying well above a bank FD. We explain the credit risk and lock-in before you invest.",
  },
  {
    tag: "Private equity",
    title: "Get in before the IPO",
    text: "Own a piece of fast-growing private companies before they list, through funds usually open only to big investors.",
  },
  {
    tag: "Stock portfolios",
    title: "India's top fund managers, from ₹2.5 lakh",
    text: "Focused portfolios run by the same managers big investors use, without needing crores to start.",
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
