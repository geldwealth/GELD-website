"use client";

import React from "react";

// Every button on the landing page goes to the thank-you page with a full page
// load, so the Meta Pixel counts it the same way as before. That page then opens
// Zoom registration (or WhatsApp between sessions).
// On lp.geldwealth.com it is /thank-you; on the main site and on previews the
// landing page lives under /lp, so there it is /lp/thank-you.
export default function CtaLink({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a
      href="/thank-you"
      className={className}
      onClick={(e) => {
        if (window.location.pathname.startsWith("/lp")) {
          e.preventDefault();
          window.location.assign("/lp/thank-you");
        }
      }}
    >
      {children}
    </a>
  );
}
