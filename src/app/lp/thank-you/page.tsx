import type { Metadata } from "next";
import styles from "../../components/Landing/Landing.module.css";
import MetaPixel from "../../components/Landing/MetaPixel";
import AutoForward from "../../components/Landing/AutoForward";
import { WHATSAPP_URL } from "../../components/Landing/links";
import { getLandingData } from "../../lib/landingWebinar";
import { INSTAGRAM_URL } from "../../lib/webinarPoster";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Thank you | GELD Wealth Webinar" },
  robots: { index: false, follow: false },
};

const HIDE_CHROME = `.app-header-container,.page-scroll-container>footer,aside[aria-label="Social media links"]{display:none!important}`;

// Every button on the landing page lands here (the ads count this page as the
// conversion). It then opens Zoom registration for the booked session, or
// WhatsApp when no session is booked yet.
export default async function ThankYouPage() {
  const data = await getLandingData();
  const zoom = !data.isPast ? data.registerUrl : undefined;
  const to = zoom || WHATSAPP_URL;
  return (
    <div className={styles.page}>
      <style>{HIDE_CHROME}</style>
      <MetaPixel />
      <AutoForward to={to} />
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
        <p className={styles.eyebrow}>Thank you</p>
        <h1 className={styles.h1}>
          One last step <span className={styles.gold}>{zoom ? "on Zoom." : "on WhatsApp."}</span>
        </h1>
        <p className={styles.sub}>
          {zoom
            ? "We're opening the Zoom registration page. Add your name and email there and Zoom will email you your joining link."
            : "We're opening WhatsApp with a message ready to send. Send it and we'll share the date and joining link for the next session."}
        </p>
        <div className={styles.actions}>
          <a href={to} className={styles.btnDark}>{zoom ? "Open Zoom registration" : "Open WhatsApp"}</a>
          {zoom ? (
            <a href="https://www.geldwealth.com" className={styles.btnLink}>Visit geldwealth.com</a>
          ) : (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={styles.btnLink}>Follow us on Instagram</a>
          )}
        </div>
        <p className={styles.ctaNote}>If nothing opens in a few seconds, tap the button above.</p>
      </main>
    </div>
  );
}
