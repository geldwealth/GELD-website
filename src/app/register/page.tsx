import { redirect } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { INSTAGRAM_URL, isPastSession } from "../lib/webinarPoster";

// Stable link for the Instagram bio: always sends people to the current
// webinar's Zoom registration page (registerUrl in the "landingWebinar" doc).
export const dynamic = "force-dynamic";

const FALLBACK = "https://lp.geldwealth.com/";

export default async function RegisterRedirect() {
  let url = FALLBACK;
  try {
    const d = await client.fetch<{ registerUrl?: string; eventDateTime?: string } | null>(
      `*[_id == "landingWebinar"][0]{registerUrl,eventDateTime}`,
      {},
      { cache: "no-store" }
    );
    const r = d?.registerUrl;
    if (isPastSession(d?.eventDateTime)) url = INSTAGRAM_URL;
    else if (typeof r === "string" && /^https:\/\/([a-z0-9-]+\.)*zoom\.us\//.test(r)) url = r;
  } catch {
    /* use fallback */
  }
  redirect(url);
}
