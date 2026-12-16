"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./SocialRail.module.css";
import { SOCIALS, SocialIcon } from "../../lib/socialLinks";

const socialLinks = SOCIALS.map((so) => ({
  label: so.label === "Google" ? "Google reviews" : so.label,
  href: so.url,
  icon: <SocialIcon name={so.key} size={15} />,
}));

export default function SocialRail() {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const scrollEl = document.querySelector(".page-scroll-container");
    if (!scrollEl) {
      return;
    }

    lastScrollY.current = scrollEl.scrollTop;

    const onScroll = () => {
      const currentY = scrollEl.scrollTop;
      const delta = currentY - lastScrollY.current;

      if (currentY < 64) {
        setVisible(true);
      } else if (delta > 10) {
        setVisible(false);
      } else if (delta < -10) {
        setVisible(true);
      }

      lastScrollY.current = currentY;
    };

    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    return () => scrollEl.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside
      className={`${styles.rail} ${visible ? styles.visible : styles.hidden}`}
      aria-label="Social media links"
    >
      <ul className={styles.list}>
        {socialLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              aria-label={link.label}
            >
              {link.icon}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
