import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { WEBINAR_DETAILS_QUERY, WEBINAR_QUERY } from "@/sanity/lib/queries";

const FALLBACK_POSTER = {
  src: "/webinar_poster.jpg",
  alt: "GELD Wealth free weekly webinar poster",
} as const;

export type WebinarDetails = {
  eyebrow?: string;
  headline?: string;
  highlight?: string;
  subtitle?: string;
  meta?: string;
  registerUrl?: string;
  points?: string[];
  isPast?: boolean;
};

export type WebinarPoster = {
  src: string;
  alt: string;
  details?: WebinarDetails;
};

type WebinarDetailsDoc = {
  heroEyebrow?: string;
  heroHeadline?: string;
  heroHighlight?: string;
  heroSubtitle?: string;
  eventMeta?: string;
  eventDateTime?: string;
  registerUrl?: string;
  points?: (string | null)[];
} | null;

export const INSTAGRAM_URL = "https://www.instagram.com/geld.wealth/";

// Shown when the last published session has already happened and the next
// one has not been published yet, so the site never advertises a past date.
const NEXT_SESSION_SOON: WebinarDetails = {
  eyebrow: "Free live webinar · Saturdays, 11 AM",
  headline: "Next live session",
  highlight: "announced soon.",
  subtitle:
    "We host a free live session with a fund manager most Saturdays. Follow us on Instagram for the next date, or book a free Wealth Checkup in the meantime.",
  meta: "Live on Zoom · Free",
  registerUrl: INSTAGRAM_URL,
  points: [
    "Fund managers explain how they pick stocks and build portfolios",
    "What the current market means for your goals",
    "Live Q&A: bring your questions",
  ],
  isPast: true,
};

export function isPastSession(eventDateTime?: string): boolean {
  if (!eventDateTime) return false;
  const t = Date.parse(eventDateTime);
  // Treat a session as over 3 hours after it starts.
  return Number.isFinite(t) && Date.now() > t + 3 * 60 * 60 * 1000;
}

async function getWebinarDetails(): Promise<WebinarDetails | undefined> {
  try {
    const d = await client.fetch<WebinarDetailsDoc>(
      WEBINAR_DETAILS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    if (!d) return undefined;
    if (isPastSession(d.eventDateTime)) return NEXT_SESSION_SOON;
    const registerUrl =
      typeof d.registerUrl === "string" && /^https:\/\//.test(d.registerUrl)
        ? d.registerUrl
        : undefined;
    return {
      eyebrow: d.heroEyebrow?.trim() || undefined,
      headline: d.heroHeadline?.trim() || undefined,
      highlight: d.heroHighlight?.trim() || undefined,
      subtitle: d.heroSubtitle?.trim() || undefined,
      meta: d.eventMeta?.trim() || undefined,
      registerUrl,
      points: (d.points || [])
        .filter((p): p is string => typeof p === "string" && p.trim().length > 0)
        .slice(0, 6),
    };
  } catch {
    return undefined;
  }
}

type WebinarDoc = {
  poster?: {
    asset?: { _id?: string; _ref?: string };
    alt?: string;
  };
} | null;

export async function getWebinarPoster(): Promise<WebinarPoster> {
  const details = await getWebinarDetails();
  if (details?.isPast) {
    // Don't show last week's poster once that session is over.
    return {
      src: "/events/anil-jha-vikas-khemani.jpg",
      alt: "Anil Jha with fund manager Vikas Khemani",
      details,
    };
  }
  try {
    const data = await client.fetch<WebinarDoc>(
      WEBINAR_QUERY,
      {},
      { next: { revalidate: 60 } }
    );

    if (data?.poster?.asset) {
      return {
        src: urlFor(data.poster).width(1280).auto("format").quality(90).url(),
        alt: data.poster.alt?.trim() || FALLBACK_POSTER.alt,
        details,
      };
    }
  } catch {
    // Fall back to the local poster if Sanity is unavailable.
  }

  return { ...FALLBACK_POSTER, details };
}
