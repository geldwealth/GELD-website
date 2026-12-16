"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { getContactIntent, resolveContactIntent } from "@/app/lib/contactContext";
import {
  GENERIC_WHATSAPP_TEXT,
  markWhatsAppOpened,
  readPendingWhatsApp,
  whatsappUrl,
} from "@/app/lib/whatsapp";

import styles from "../page.module.css";

// The contact forms send their details on WhatsApp: this page opens WhatsApp
// with the visitor's message typed in (once), and keeps a button in case it
// does not open or they come back to it.
export default function ThankYouClient() {
  const searchParams = useSearchParams();
  const intent = resolveContactIntent(searchParams.get("intent"));
  const context = getContactIntent(intent);
  const [waUrl, setWaUrl] = useState(() => whatsappUrl(GENERIC_WHATSAPP_TEXT));

  useEffect(() => {
    const pending = readPendingWhatsApp();
    if (!pending.url) return;
    setWaUrl(pending.url);
    if (pending.opened) return;
    const timer = window.setTimeout(() => {
      markWhatsAppOpened();
      window.location.assign(pending.url as string);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.cardWrapper}>
          <div className={styles.card}>
            <div className={styles.successState}>
              <div className={styles.successIcon}>
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 20.5l1.8-5.2A8.4 8.4 0 1 1 21 11.5z" />
                  <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
                </svg>
              </div>
              <div className={styles.badge}>
                <span className={styles.badgeText}>{context.formBadge}</span>
              </div>
              <h2 className={styles.title}>One last step on WhatsApp</h2>
              <p className={styles.successSubtitle}>
                WhatsApp is opening with your details typed in. Tap send and our team will get back to you shortly.
              </p>
              <div className={styles.thankYouActions}>
                <a href={waUrl} className={styles.returnBtn}>
                  Open WhatsApp
                </a>
                <Link href="/" className={styles.secondaryReturnBtn}>
                  Return to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
