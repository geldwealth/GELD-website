"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Hero.module.css";

const MANAGERS = [
  { name: "Raamdeo Agrawal", src: "/ramdeoagrawal1.jpg" },
  { name: "Sunil Singhania", src: "/Sunil Singhania.jpg" },
  { name: "Pankaj Murarka", src: "/Pankaj Murarka.jpg" },
  { name: "Vikas Khemani", src: "/Vikas Khemani.jpeg" },
  { name: "Shailesh Saraf", src: "/ShaileshSaraf.jpg" },
];

export default function Hero() {
  return (
    <main className={styles.hero}>
      <div className={styles.heroLeft}>
        <span className={styles.kicker}>
          <span className={styles.kickerBar} aria-hidden="true" />
          GELD Wealth · Lower Parel, Mumbai
        </span>
        <h1 className={styles.title}>
          Steady <span className={styles.serifText}> Advice.</span>
          <span className={styles.subtitleRow}>Every Market</span>
        </h1>
        <p className={styles.subtitle}>
          One clear plan for all your money, with access to India&apos;s top fund
          managers. From a Lower Parel team you can actually meet.
        </p>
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
            Raamdeo Agrawal, Sunil Singhania, Pankaj Murarka, Vikas Khemani, Shailesh Saraf and more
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
