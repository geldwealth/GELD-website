import React from "react";
import Image from "next/image";
import styles from "./Landing.module.css";
import Countdown from "./Countdown";
import CtaLink from "./CtaLink";
import MetaPixel from "./MetaPixel";
import type { LandingData } from "../../lib/landingWebinar";
import { INSTAGRAM_URL } from "../../lib/webinarPoster";

const SITE = "https://www.geldwealth.com";
const PHONE = "+91\u00a099208\u00a043829"; // non-breaking spaces keep the number on one line

function faqs(viaZoom: boolean) {
  return [
    { q: "Is the webinar really free?", a: "Yes. There is no fee and no sales pitch. It is an educational session." },
    {
      q: "How do I join?",
      a: viaZoom
        ? "Tap \"Reserve my free seat\" and register on Zoom with your name and email. Zoom will email you your joining link."
        : "Tap \"Get the next date on WhatsApp\" and send us the message. We will share the date and Zoom joining link for the next session.",
    },
    { q: "Who is it for?", a: "Working professionals, business owners and families who want a clearer plan for their money, from first-time investors to experienced ones." },
    { q: "Is this investment advice?", a: "No. The session is for education only. For advice on your own portfolio, book a free Wealth Checkup with our team." },
  ];
}

// Hides the main site header, footer and side icons on this landing page.
const HIDE_CHROME = `.app-header-container,.page-scroll-container>footer,aside[aria-label="Social media links"]{display:none!important}`;

export default function Landing({ data }: { data: LandingData }) {
  const past = data.isPast;
  // Booked session with a Zoom link: buttons lead to Zoom registration.
  // Otherwise they lead to WhatsApp for the next date.
  const viaZoom = !past && Boolean(data.registerUrl);
  const topic = data.topics?.[0];
  const topicTitle = past
    ? "Next GELD webinar"
    : topic?.title || [data.heroHeadline, data.heroHighlight].filter(Boolean).join(" ") || "GELD weekly webinar";

  return (
    <div className={styles.page}>
      <style>{HIDE_CHROME}</style>
      <MetaPixel />

      {/* Top bar */}
      <header className={styles.bar}>
        <a href={SITE} className={styles.brand} aria-label="GELD Wealth home">
          <span className={styles.brandBar} aria-hidden="true" />
          <span className={styles.brandText}>
            <span className={styles.brandName}>GELD</span>
            <span className={styles.brandSub}>WEALTH</span>
          </span>
        </a>
        <CtaLink className={styles.barCta}>{viaZoom ? "Reserve free seat" : "WhatsApp us"}</CtaLink>
      </header>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <div className={styles.pill}>
            <span className={styles.pillDark}>
              <span className={styles.liveDot} aria-hidden="true" />
              Free live webinar
            </span>
            <span className={styles.pillGold}>Free</span>
          </div>
          {past ? (
            <>
              <p className={styles.eyebrow}>Saturdays · 11:00 AM IST · Live on Zoom</p>
              <h1 className={styles.h1}>
                Next live session <span className={styles.gold}>announced soon.</span>
              </h1>
              <p className={styles.sub}>
                Every few Saturdays we host a free live session with one of India&apos;s top fund managers.
                Message us on WhatsApp and we&apos;ll send you the next date and joining link.
              </p>
            </>
          ) : (
            <>
              {data.heroEyebrow && <p className={styles.eyebrow}>{data.heroEyebrow}</p>}
              <h1 className={styles.h1}>
                {data.heroHeadline || "Steady advice."}{" "}
                <span className={styles.gold}>{data.heroHighlight || "Every market."}</span>
              </h1>
              {data.heroSubtitle && <p className={styles.sub}>{data.heroSubtitle}</p>}
              {data.eventMeta && <p className={styles.meta}>{data.eventMeta}</p>}
              <Countdown to={data.eventDateTime} />
            </>
          )}
          <div className={styles.actions}>
            <CtaLink className={styles.btnDark}>{viaZoom ? "Reserve my free seat" : "Get the next date on WhatsApp"}</CtaLink>
            {past && (
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={styles.btnLink}>Follow us on Instagram</a>
            )}
          </div>
        </div>

        {past && (
          <div className={styles.posterWrap}>
            <div className={styles.posterFrame}>
              <Image src="/events/anil-jha-vikas-khemani.jpg" alt="Anil Jha with fund manager Vikas Khemani" width={900} height={1000} className={styles.posterImg} priority sizes="(max-width: 900px) 90vw, 420px" />
            </div>
          </div>
        )}

        {!past && data.poster && (
          <div className={styles.posterWrap}>
            <div className={styles.posterFrame}>
              <Image src={data.poster} alt={topicTitle} width={1080} height={1350} className={styles.posterImg} priority sizes="(max-width: 900px) 90vw, 420px" />
            </div>
          </div>
        )}
      </section>

      {/* What you'll learn */}
      {!past && topic && (topic.points?.length || 0) > 0 && (
        <section className={`${styles.section} ${styles.dark}`}>
          <div className={styles.inner}>
            <p className={styles.label}>{data.topicsIntro || "In this session, you will learn"}</p>
            <h2 className={styles.h2}>{topic.title}</h2>
            {topic.speaker && <p className={styles.byline}>With {topic.speaker}</p>}
            <ul className={styles.points}>
              {topic.points!.map((p) => (
                <li key={p}>
                  <span className={styles.check} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 12.5l4 4 8-9" /></svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            {topic.audience && <p className={styles.audience}><strong>For:</strong> {topic.audience}</p>}
          </div>
        </section>
      )}

      {/* Speakers */}
      {!past && (data.speakers?.length || 0) > 0 && (
        <section className={styles.section}>
          <div className={styles.inner}>
            <p className={styles.labelDark}>Meet the speakers</p>
            <div className={styles.speakers}>
              {data.speakers!.map((s) => (
                <article key={s.name} className={styles.speaker}>
                  {s.img && (
                    <div className={styles.speakerImg}>
                      <Image src={s.img} alt={s.name || "Speaker"} fill sizes="(max-width: 900px) 90vw, 360px" style={{ objectFit: "cover", objectPosition: "50% 15%" }} />
                    </div>
                  )}
                  <div className={styles.speakerBody}>
                    <h3 className={styles.speakerName}>{s.name}</h3>
                    {s.role && <p className={styles.speakerRole}>{s.role}</p>}
                    {s.bio && <p className={styles.speakerBio}>{s.bio}</p>}
                    {(s.stats?.length || 0) > 0 && (
                      <div className={styles.stats}>
                        {s.stats!.map((st) => (
                          <div key={`${st.label}-${st.value}`} className={styles.stat}>
                            <span className={styles.statValue}>{st.value}</span>
                            <span className={styles.statLabel}>{st.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Who should attend */}
      {(data.audienceItems?.length || 0) > 0 && (
        <section className={`${styles.section} ${styles.goldBand}`}>
          <div className={styles.inner}>
            <p className={styles.labelDark}>Who should attend</p>
            <ul className={styles.audienceList}>
              {data.audienceItems!.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* About GELD */}
      <section className={styles.section}>
        <div className={`${styles.inner} ${styles.about}`}>
          <div>
            <p className={styles.labelDark}>About GELD Wealth</p>
            <h2 className={styles.h2Dark}>
              Steady advice. <span className={styles.gold}>Every market.</span>
            </h2>
            <p className={styles.aboutText}>
              A Lower Parel, Mumbai team that helps you turn scattered investments into one clear plan,
              with access to India&apos;s top fund managers and options most investors never hear about.
            </p>
          </div>
          <ul className={styles.aboutList}>
            <li>Free live webinars with fund managers</li>
            <li>Public and private equity, mutual funds, bonds, loans and insurance</li>
            <li>A team you can actually meet</li>
          </ul>
        </div>
      </section>

      {/* Reserve */}
      <section id="reserve" className={`${styles.section} ${styles.dark}`}>
        <div className={`${styles.inner} ${styles.reserve}`}>
          <div>
            <p className={styles.label}>{past ? "Next session" : "Reserve your seat"}</p>
            <h2 className={styles.h2}>{past ? "Be first to hear about the next session." : "One hour that could change how you invest."}</h2>
            <p className={styles.reserveText}>
              {past
                ? "We'll send you the date and joining link as soon as the next session is announced."
                : "It's free, and you can ask the speakers your questions live."}
            </p>
            {!past && <Countdown to={data.eventDateTime} />}
          </div>
          <div className={styles.ctaCard}>
            <p className={styles.ctaCardLabel}>{viaZoom ? "Free seat" : "Next date"}</p>
            <p className={styles.ctaCardTitle}>{viaZoom ? "Register on Zoom in under a minute" : "Get the date on WhatsApp"}</p>
            <ol className={styles.ctaSteps}>
              <li><b>1</b>Tap the button below.</li>
              {viaZoom ? (
                <>
                  <li><b>2</b>Add your name and email on the Zoom page.</li>
                  <li><b>3</b>Zoom emails you your joining link.</li>
                </>
              ) : (
                <>
                  <li><b>2</b>Send the message that opens in WhatsApp.</li>
                  <li><b>3</b>We send you the date and joining link.</li>
                </>
              )}
            </ol>
            <CtaLink className={styles.btnDark}>{viaZoom ? "Reserve my free seat" : "Open WhatsApp"}</CtaLink>
            <p className={styles.ctaNote}>
              {viaZoom ? "Opens the Zoom registration page for this session." : `Opens a chat with GELD Wealth on ${PHONE}.`}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <p className={styles.labelDark}>Questions</p>
          <div className={styles.faqs}>
            {faqs(viaZoom).map((f) => (
              <details key={f.q} className={styles.faq}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerRow}>
          <a href={SITE} className={styles.footerLink}>www.geldwealth.com</a>
          <a href="mailto:Support@geldwealth.com" className={styles.footerLink}>Support@geldwealth.com</a>
          <a href="tel:+919920843829" className={styles.footerLink}>{PHONE}</a>
        </div>
        <p className={styles.disclaimer}>
          Investments in securities market are subject to market risks. Read all related documents carefully before investing.
          This webinar is for educational purposes only and is not investment advice.
        </p>
      </footer>
    </div>
  );
}
