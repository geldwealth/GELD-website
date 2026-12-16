"use client";

import type { WebinarDetails } from "../../lib/webinarPoster";
import type { LatestSocial } from "../../lib/socialPosts";

import React, { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import styles from "../../page.module.css";
import Background from "../Background/Background";
import Hero from "../Hero/Hero";
import Footer from "../Footer/Footer";

const About = dynamic(() => import("../About/About"), { ssr: false });
const HomeProducts = dynamic(() => import("../HomeProducts/HomeProducts"), {
  ssr: false,
});
const Stats = dynamic(() => import("../Stats/Stats"), { ssr: false });
const Webinar = dynamic(() => import("../Webinar/Webinar"), { ssr: false });
const SocialMedia = dynamic(() => import("../SocialMedia/SocialMedia"), {
  ssr: false,
});
const Contact = dynamic(() => import("../Contact/Contact"), { ssr: false });
const HowItWorks = dynamic(() => import("../HomeSections/HowItWorks"), { ssr: false });
const GapWeFill = dynamic(() => import("../HomeSections/GapWeFill"), { ssr: false });
const InTheRoom = dynamic(() => import("../HomeSections/InTheRoom"), { ssr: false });
const HomeFAQ = dynamic(() => import("../HomeSections/HomeFAQ"), { ssr: false });

export default function HomeClient({
  webinarPoster,
  latestSocial,
}: {
  webinarPoster?: { src: string; alt: string; details?: WebinarDetails };
  latestSocial?: LatestSocial;
}) {
  const aboutRef = useRef<HTMLElement>(null);
  const productsRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const webinarRef = useRef<HTMLElement>(null);
  const socialMediaRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const howRef = useRef<HTMLElement>(null);
  const optionsRef = useRef<HTMLElement>(null);
  const roomRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) => {
    if (ref.current) {
      let el: HTMLElement | null = ref.current;
      while (el && !el.id) {
        el = el.parentElement;
      }
      const id = el ? el.id : null;
      if (id && typeof window !== "undefined" && (window as any).__customScrollTo) {
        (window as any).__customScrollTo(id);
      } else {
        ref.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const scrollContainer = document.querySelector(".page-scroll-container");
    if (scrollContainer) {
      scrollContainer.classList.add("homeSnapContainer");
    }
    return () => {
      if (scrollContainer) {
        scrollContainer.classList.remove("homeSnapContainer");
      }
    };
  }, []);

  return (
    <div className={styles.container}>
      <Background />

      <div id="hero" className={styles.heroBand}>
        <div className={styles.wrapper}>
          <Hero />
          <Footer onScrollClick={() => scrollTo(aboutRef)} centerScroll />
        </div>
      </div>

      <div id="about" className={`${styles.fullSection} deferredSection`}>
        <About ref={aboutRef} onScrollDown={() => scrollTo(optionsRef)} />
      </div>

      <div id="options" className={`${styles.fullSection} deferredSection`}>
        <GapWeFill ref={optionsRef} onScrollDown={() => scrollTo(howRef)} />
      </div>

      <div id="how-it-works" className={`${styles.fullSection} deferredSection`}>
        <HowItWorks ref={howRef} onScrollDown={() => scrollTo(productsRef)} />
      </div>

      <div id="products" className={`${styles.fullSection} deferredSection`}>
        <HomeProducts ref={productsRef} onScrollDown={() => scrollTo(statsRef)} />
      </div>

      <div id="stats" className={`${styles.fullSection} deferredSection`}>
        <Stats ref={statsRef} isGoldenBg onScrollDown={() => scrollTo(roomRef)} />
      </div>

      <div id="events" className={`${styles.fullSection} deferredSection`}>
        <InTheRoom ref={roomRef} onScrollDown={() => scrollTo(webinarRef)} />
      </div>

      <div id="webinar" className={`${styles.fullSection} deferredSection`}>
        <Webinar
          ref={webinarRef}
          onScrollDown={() => scrollTo(socialMediaRef)}
          posterSrc={webinarPoster?.src}
          posterAlt={webinarPoster?.alt}
          details={webinarPoster?.details}
        />
      </div>

      <div id="socialmedia" className={`${styles.fullSection} deferredSection`}>
        <SocialMedia
          ref={socialMediaRef}
          onScrollDown={() => scrollTo(faqRef)}
          latest={latestSocial}
        />
      </div>

      <div id="faq" className={`${styles.fullSection} deferredSection`}>
        <HomeFAQ ref={faqRef} onScrollDown={() => scrollTo(contactRef)} />
      </div>

      <div id="contact" className={`${styles.fullSection} deferredSection`}>
        <Contact ref={contactRef} />
      </div>
    </div>
  );
}
