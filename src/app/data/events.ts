// Events and industry moments shown in "GELD in the Room" (home and /events).
// Add new items at the top of each list.

export type EventReel = {
  title: string;
  caption: string;
  date: string;
  cover: string;
  /** CSS object-position for the cover crop */
  focus?: string;
  url: string;
};

export type LeaderPhoto = {
  name: string;
  role: string;
  src: string;
};

export const eventReels: EventReel[] = [
  {
    title: "Motilal Oswal's 31st Annual Wealth Creation Study",
    caption: "My biggest takeaways from the study with Raamdeo Agrawal, in under a minute.",
    date: "December 2026",
    cover: "/events/reel-wealth-creation-study.jpg",
    focus: "center 58%",
    url: "https://www.instagram.com/reel/DgzkrE4RtZj/",
  },
  {
    title: "Investors meet India's top fund managers",
    caption: "100 investors, India's top fund managers, and zero hesitation in asking the hard questions.",
    date: "October 2026",
    cover: "/events/reel-fund-manager-meet.jpg",
    focus: "center 82%",
    url: "https://www.instagram.com/reel/De9EJ-UR8-4/",
  },
];

export const leaderPhotos: LeaderPhoto[] = [
  { name: "Raamdeo Agrawal", role: "Co-founder, Motilal Oswal", src: "/events/anil-jha-raamdeo-agrawal.jpg" },
  { name: "Nilesh Shah", role: "MD, Kotak AMC", src: "/events/anil-jha-nilesh-shah.jpg" },
  { name: "Prashant Jain", role: "Ex HDFC AMC", src: "/events/anil-jha-prashant-jain.jpg" },
  { name: "Vikas Khemani", role: "Founder, Carnelian", src: "/events/anil-jha-vikas-khemani.jpg" },
  { name: "Vijay Kedia & Anil Singhvi", role: "Investor · Zee Business", src: "/events/anil-jha-vijay-kedia-anil-singhvi.jpg" },
];
