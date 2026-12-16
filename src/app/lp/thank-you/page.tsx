import type { Metadata } from "next";
import styles from "../../components/Landing/Landing.module.css";
import MetaPixel from "../../components/Landing/MetaPixel";
import { getLandingData } from "../../lib/landingWebinar";
import { INSTAGRAM_URL } from "../../lib/webinarPoster";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Thank you | GELD Wealth Webinar" },
  robots: { index: false, follow: false },
};

const HIDE_CHROME = `.app-header-container,.page-scroll-container>footer,aside[aria-label="Social media links"]{display:none!important}`;

export default async function ThankYouPage() {
  const data = await getLandingData();
  const zoom = !data.isPast ? data.registerUrl : undefined;
  return (
    <div className={styles.page}>
      <style>{HIDE_CHROME}</style>
      <MetaPixel />
      <header className={styles.bar}>
        <a href="https://www.geldwealth.com" className={styles.brand} aria-label="GELD Wealth home">
          <span className={styles.brandBar} aria-hidden="true" />
          <span className={styles.brandText}>
            <span className={styles.brandName}>GELD</span>
            <span className={styles.brandSub}>WEALTH</span>
          </span>
        </a>
      </header>
      <main className={styles.thanks}>
        <p className={styles.eyebrow}>{data.isPast ? "You're on the list" : "Seat reserved"}</p>
        <h1 className={styles.h1}>
          Thank you for <span className={styles.gold}>your interest.</span>
        </h1>
        <p className={styles.sub}>
          {zoom
            ? "One last step: register on Zoom so you get your personal joining link by email."
            : "We'll send you the date and joining link for the next session soon. Our team may also call you to help."}
        </p>
        <div className={styles.actions}>
          {zoom ? (
            <a href={zoom} target="_blank" rel="noopener noreferrer" className={styles.btnDark}>Register on Zoom</a>
          ) : (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={styles.btnDark}>Follow us on Instagram</a>
          )}
          <a href="https://www.geldwealth.com" className={styles.btnLink}>Visit geldwealth.com</a>
        </div>
      </main>
    </div>
  );
}
