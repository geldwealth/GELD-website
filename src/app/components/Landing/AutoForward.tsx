"use client";

import { useEffect } from "react";

type PixelWindow = Window & { fbq?: { callMethod?: unknown } };

// Opens `to` (Zoom registration or WhatsApp) once the Meta Pixel has loaded and
// recorded this page view, or after 2.5 seconds at most if it is blocked.
// It replaces this page in the history, so Back returns to the landing page
// instead of bouncing straight back to Zoom.
export default function AutoForward({ to }: { to: string }) {
  useEffect(() => {
    const started = Date.now();
    let timer: number | undefined;
    const poll = window.setInterval(() => {
      const pixelReady = Boolean((window as PixelWindow).fbq?.callMethod);
      if (pixelReady || Date.now() - started > 2500) {
        window.clearInterval(poll);
        timer = window.setTimeout(() => window.location.replace(to), pixelReady ? 400 : 0);
      }
    }, 100);
    return () => {
      window.clearInterval(poll);
      if (timer) window.clearTimeout(timer);
    };
  }, [to]);

  return null;
}
