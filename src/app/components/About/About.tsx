"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./About.module.css";
import Image from "next/image";
import ScrollButton from "../ScrollButton/ScrollButton";

const PARTNERS = [
  { name: "Abakkus", src: "/pms-logos/abakkus.png" },
  { name: "Carnelian", src: "/pms-logos/carnelian.png" },
  { name: "Renaissance", src: "/pms-logos/renaissance.png" },
  { name: "Unifi", src: "/pms-logos/unifi.png" },
  { name: "Alchemy", src: "/pms-logos/alchemy-v2.png" },
  { name: "Marathon Trends", src: "/pms-logos/marathon.png" },
  { name: "Buoyant", src: "/pms-logos/buoyant.png" },
];

interface AboutProps {
  ref?: React.RefObject<HTMLElement | null>;
  onScrollDown?: () => void;
}

export default function About({ ref, onScrollDown }: AboutProps) {
  const [isVisible, setIsVisible] = useState(false);
  const fallbackRef = useRef<HTMLElement>(null);
  const activeRef = ref || fallbackRef;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.15,
      }
    );

    const current = activeRef.current;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) {
        observer.unobserve(current);
      }
    };
  }, [activeRef]);

  return (
    <section ref={activeRef} className={`${styles.aboutSection} ${isVisible ? styles.revealed : ""}`}>
      <div className={styles.aboutContainer}>
        {/* Badge */}
        <div className={styles.aboutBadge}>
          <span className={styles.aboutBadgeText}>Why GELD exists</span>
        </div>

        {/* Main Paragraph */}
        <p className={styles.aboutText}>
          <span className={styles.serifItalic}>12 mutual funds. 3 FDs. 2 policies. Some stocks a friend suggested.</span>{" "}
          <span className={styles.highlightText}>Most people we meet have plenty of investments and no plan.</span>{" "}
          <span className={styles.fadeText}>We turn everything you own into one clear plan, built around your goals,</span>{" "}
          <span className={styles.fadeText}>and stay with you through every market.</span>
        </p>

        {/* Partners */}
        <div className={styles.partners}>
          <span className={styles.partnersLabel}>Fund houses you can access through GELD</span>
          <div className={styles.partnerLogos}>
            {PARTNERS.map((p) => (
              <span key={p.name} className={styles.partnerLogo}>
                <Image src={p.src} alt={p.name} width={140} height={48} className={styles.partnerImg} />
              </span>
            ))}
          </div>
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


