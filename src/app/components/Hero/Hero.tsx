"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";

const MANAGERS = [
  { name: "Vikas Khemani", src: "/Vikas Khemani.jpeg" },
  { name: "Raamdeo Agrawal", src: "/ramdeoagrawal1.jpg" },
  { name: "Sunil Singhania", src: "/Sunil Singhania.jpg" },
  { name: "Pankaj Murarka", src: "/Pankaj Murarka.jpg" },
  { name: "Shailesh Saraf", src: "/ShaileshSaraf.jpg" },
];

// Planning services: three per line on wider screens, two per line on phones.
const SERVICES = [
  "Wealth planning",
  "Retirement planning",
  "Estate planning",
  "Succession planning",
  "Tax-efficient investing",
  "Wealth preservation",
];

const PLAN = ["Stocks & mutual funds", "Private equity", "Fixed income", "Insurance", "Loans", "and more"];

export default function Hero() {
  return (
    <main className={styles.hero}>
      <div className={styles.heroLeft}>
        <h1 className={styles.title}>
          Steady <span className={styles.serifText}> Advice.</span>
          <span className={styles.subtitleRow}>Every Market</span>
        </h1>
        <p className={styles.tagline}>
          Helping you invest in{" "}
          <span className={styles.taglineKeep}>
            India&apos;s <span className={styles.taglineGold}>golden era.</span>
          </span>
        </p>
        <ul className={styles.services} aria-label="What we plan with you">
          {SERVICES.map((s, i) => (
            <React.Fragment key={s}>
              {i === 3 && <li className={`${styles.serviceBreak} ${styles.serviceBreakWide}`} aria-hidden="true" />}
              {(i === 2 || i === 4) && <li className={`${styles.serviceBreak} ${styles.serviceBreakNarrow}`} aria-hidden="true" />}
              <li
                className={[
                  styles.service,
                  i === 0 && styles.serviceFirst,
                  i === 3 && styles.serviceRowWide,
                  (i === 2 || i === 4) && styles.serviceRowNarrow,
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {s}
              </li>
            </React.Fragment>
          ))}
        </ul>
        <div className={styles.plan}>
          <span className={styles.planLabel}>All in one plan</span>
          <ul className={styles.planTags}>
            {PLAN.map((p, i) => (
              <React.Fragment key={p}>
                <li className={styles.planTag}>{p}</li>
                {/* Even rows, so "and more" never sits alone: 3 + 3 on wide screens, 2 + 2 + 2 on phones */}
                {i === 2 && <li className={`${styles.planBreak} ${styles.planBreakWide}`} aria-hidden="true" />}
                {(i === 1 || i === 3) && <li className={`${styles.planBreak} ${styles.planBreakNarrow}`} aria-hidden="true" />}
              </React.Fragment>
            ))}
          </ul>
        </div>
        <div className={styles.heroActions}>
          <div className={styles.primaryCtaWrapper}>
            <div className={styles.primaryCtaGlow}></div>
            <Link href="/contact?intent=wealth-checkup" className={styles.primaryCta}>
              Book a Free Wealth Checkup
            </Link>
          </div>
          <div className={styles.divider}></div>
          <Link href="/webinar" className={styles.secondaryCta}>
            Join the free Saturday webinar
          </Link>
        </div>
      </div>

      <div className={styles.heroRight}>
        <Link href="/fund-managers" className={styles.facesCard} aria-label="Meet the fund managers">
          <span className={styles.facesEyebrow}>Access India&apos;s top fund managers</span>
          <div className={styles.facesRow}>
            {MANAGERS.map((m) => (
              <span key={m.name} className={styles.face} title={m.name}>
                <Image src={m.src} alt={m.name} width={84} height={84} className={styles.faceImg} />
              </span>
            ))}
          </div>
          <p className={styles.facesNames}>
            Vikas Khemani, Raamdeo Agrawal, Sunil Singhania, Pankaj Murarka, Shailesh Saraf and more
          </p>
          <div className={styles.facesFooter}>
            <span className={styles.badge}>No extra cost to you</span>
            <span className={styles.changeText}>Meet them →</span>
          </div>
        </Link>
      </div>
    </main>
  );
}
