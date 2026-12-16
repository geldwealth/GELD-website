"use client";

import React from "react";
import Link from "next/link";
import styles from "./HomeSections.module.css";
import ScrollButton from "../ScrollButton/ScrollButton";
import { useReveal } from "./useReveal";
import { SOCIALS, SocialIcon } from "../../lib/socialLinks";

export const HOME_FAQS = [
  {
    q: "Who can invest through GELD?",
    a: "Anyone, from a first monthly SIP to families planning large lumpsums. Mutual funds start at ₹500 a month and mini stock portfolios at ₹2.5 lakh. Some products, like AIFs, are meant for experienced investors with larger tickets.",
  },
  {
    q: "What are the minimum amounts?",
    a: "Mutual funds from ₹500 a month, mini stock portfolios from about ₹2.5 lakh, professionally managed stock portfolios from ₹50 lakh, and AIFs from ₹1 crore, as set by the regulator.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. Fund managers charge their standard fee whether you come through GELD or go direct. We do not add anything on top, and every charge is shown to you before you invest.",
  },
  {
    q: "I already have mutual funds. Do I need to sell them?",
    a: "Not necessarily. We first review what you hold. Many existing funds stay. We only suggest changes where there is a clear reason, such as heavy overlap or a fund that no longer fits your goal.",
  },
  {
    q: "Can I withdraw my money anytime?",
    a: "It depends on the product. Equity mutual funds and stock portfolios can usually be redeemed anytime. AIFs and some bonds have a lock-in. We explain this before you invest.",
  },
  {
    q: "Can I meet the team in person?",
    a: "Yes. Our office is at Lodha Signet, Lower Parel, Mumbai. You can also join our free live webinar most Saturdays at 11 AM.",
  },
];

export default function HomeFAQ({ ref, onScrollDown }: { ref?: React.RefObject<HTMLElement | null>; onScrollDown?: () => void }) {
  const { activeRef, isVisible } = useReveal(ref);
  return (
    <section ref={activeRef} className={`${styles.section} ${styles.gold} ${isVisible ? styles.revealed : ""}`}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.badge}>Questions</span>
          <h2 className={styles.title}>
            Before you <em>ask.</em>
          </h2>
        </div>
        <div className={styles.faqWrap}>
          <div className={styles.faqList}>
            {HOME_FAQS.map((f, i) => (
              <details key={f.q} className={styles.faq} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <aside className={styles.side}>
            <h3 className={styles.sideTitle}>Follow GELD</h3>
            <p className={styles.sideText}>Market notes, money tips and our weekly webinar dates.</p>
            <div className={styles.socialLinks}>
              {SOCIALS.map((s) => (
                <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  <SocialIcon name={s.key} />
                  {s.label}
                  <span>{s.handle}</span>
                </a>
              ))}
            </div>
            <Link href="/contact?intent=wealth-checkup" className={styles.btnPrimary} style={{ justifyContent: "center", background: "linear-gradient(135deg, #FEFE7B 0%, #CE953A 60%, #9C7924 100%)", color: "#0a0602" }}>
              Book a Free Wealth Checkup
            </Link>
          </aside>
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
