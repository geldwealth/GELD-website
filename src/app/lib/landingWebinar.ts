import { client } from "@/sanity/lib/client";
import { isPastSession } from "./webinarPoster";

// Everything lp.geldwealth.com shows comes from the Sanity document
// "landingWebinar", which the Saturday task updates for each session.
export const LANDING_QUERY = `*[_id == "landingWebinar"][0]{
  heroEyebrow,
  heroHeadline,
  heroHighlight,
  heroSubtitle,
  eventMeta,
  eventDateTime,
  registerUrl,
  topicsIntro,
  audienceItems,
  "poster": poster.asset->url,
  topics[]{title, speaker, theme, audience, points},
  speakers[]{name, role, bio, "img": image.asset->url, stats[]{label, value}}
}`;

export type LandingSpeaker = {
  name?: string;
  role?: string;
  bio?: string;
  img?: string;
  stats?: { label?: string; value?: string }[];
};

export type LandingTopic = {
  title?: string;
  speaker?: string;
  theme?: string;
  audience?: string;
  points?: string[];
};

export type LandingData = {
  heroEyebrow?: string;
  heroHeadline?: string;
  heroHighlight?: string;
  heroSubtitle?: string;
  eventMeta?: string;
  eventDateTime?: string;
  registerUrl?: string;
  topicsIntro?: string;
  audienceItems?: string[];
  poster?: string;
  topics?: LandingTopic[];
  speakers?: LandingSpeaker[];
  isPast: boolean;
};

const ZOOM_URL = /^https:\/\/([a-z0-9-]+\.)*zoom\.us\//;
const SANITY_IMG = /^https:\/\/cdn\.sanity\.io\//;

export async function getLandingData(): Promise<LandingData> {
  try {
    const d = await client.fetch<Omit<LandingData, "isPast"> | null>(
      LANDING_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    if (!d) return { isPast: true };
    const str = (v?: string) => (typeof v === "string" && v.trim() ? v.trim() : undefined);
    return {
      heroEyebrow: str(d.heroEyebrow),
      heroHeadline: str(d.heroHeadline),
      heroHighlight: str(d.heroHighlight),
      heroSubtitle: str(d.heroSubtitle),
      eventMeta: str(d.eventMeta),
      eventDateTime: str(d.eventDateTime),
      registerUrl: d.registerUrl && ZOOM_URL.test(d.registerUrl) ? d.registerUrl : undefined,
      topicsIntro: str(d.topicsIntro),
      audienceItems: (d.audienceItems || []).filter((a): a is string => typeof a === "string" && !!a.trim()).slice(0, 6),
      poster: d.poster && SANITY_IMG.test(d.poster) ? d.poster : undefined,
      topics: (d.topics || []).slice(0, 3).map((t) => ({
        ...t,
        points: (t.points || []).filter((p): p is string => typeof p === "string" && !!p.trim()).slice(0, 6),
      })),
      speakers: (d.speakers || []).slice(0, 3).map((s) => ({
        ...s,
        img: s.img && SANITY_IMG.test(s.img) ? s.img : undefined,
        stats: (s.stats || []).filter((x) => x && x.value && x.label).slice(0, 3),
      })),
      isPast: isPastSession(d.eventDateTime),
    };
  } catch {
    return { isPast: true };
  }
}
