import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

interface FooterProps {
  onScrollClick: () => void;
  centerScroll?: boolean;
}


export default function Footer({ onScrollClick, centerScroll = false }: FooterProps) {
  return (
    <footer className={`${styles.footer} ${centerScroll ? styles.footerCentered : ""}`}>
      {/* Scroll Indicator */}
      <div 
        className={styles.scroll} 
        onClick={onScrollClick} 
        role="button" 
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onScrollClick(); }}
      >
        <span>Scroll</span>
        <span className={styles.scrollArrow}>
          <svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 1V13M5 13L1 9M5 13L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {/* Weekly webinar pill, styled like the poster's top badge */}
      <Link href="/webinar" className={styles.livePill}>
        <span className={styles.livePillDark}>
          <span className={styles.liveDot} aria-hidden="true" />
          Live webinar every Saturday, 11 AM
        </span>
        <span className={styles.livePillGold}>Free</span>
      </Link>
    </footer>
  );
}
