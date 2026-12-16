import type { Metadata } from "next";
import Landing from "../components/Landing/Landing";
import { getLandingData } from "../lib/landingWebinar";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Free Live Webinar with India's Top Fund Managers | GELD Wealth" },
  description:
    "Join GELD Wealth's free live webinar on Zoom. Hear from experienced fund managers, ask your questions live, and leave with a clearer plan for your money.",
  alternates: { canonical: "https://lp.geldwealth.com/" },
  openGraph: {
    title: "Free Live Webinar | GELD Wealth",
    description: "Hear from India's top fund managers, live and free.",
    url: "https://lp.geldwealth.com/",
  },
};

export default async function LandingPage() {
  const data = await getLandingData();
  return <Landing data={data} />;
}
