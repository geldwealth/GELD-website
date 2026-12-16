import React from "react";

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Geld+Wealth/@19.0030951,72.8298069,17z/data=!4m8!3m7!1s0x3be7cf5e083751ff:0x534fde02a1584363!8m2!3d19.0030951!4d72.8298069!9m1!1b1!16s%2Fg%2F11nk84f_7t";

export const SOCIALS = [
  {
    key: "instagram",
    label: "Instagram",
    handle: "@geld.wealth",
    url: "https://www.instagram.com/geld.wealth/",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "GELD Wealth",
    url: "https://www.linkedin.com/company/geldwealth",
  },
  {
    key: "google",
    label: "Google",
    handle: "Read our reviews",
    url: GOOGLE_REVIEWS_URL,
  },
] as const;

export function SocialIcon({ name, size = 18 }: { name: string; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "instagram")
    return (
      <svg {...p}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg {...p}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-13h4v2" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  return (
    <svg {...p}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
