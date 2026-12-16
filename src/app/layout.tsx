import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import AppChrome from "./components/AppChrome/AppChrome";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./lib/site";

const GTM_ID = "GTM-KJQ84X74";

// Same type system as the GELD webinar posters:
// League Spartan for headings and labels, Poppins for body text.
// Self-hosted (SIL Open Font License) so builds never depend on Google Fonts.
const poppins = localFont({
  variable: "--font-sans",
  display: "swap",
  preload: true,
  src: [
    { path: "./fonts/Poppins-Regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-Medium.woff", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-SemiBold.woff", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-Bold.woff", weight: "700", style: "normal" },
  ],
});

const leagueSpartan = localFont({
  variable: "--font-display",
  display: "swap",
  preload: true,
  src: [{ path: "./fonts/LeagueSpartan-Variable.woff", weight: "100 900", style: "normal" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: Steady Advice. Every Market. | Mumbai`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: [
    "GELD Wealth",
    "Geld Wealth Mumbai",
    "mutual funds",
    "stock portfolio",
    "free investing webinar",
    "Lower Parel",
    "investing in India",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME}: Steady Advice. Every Market. | Mumbai`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/new_geld_g_logo.png",
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}: Steady Advice. Every Market. | Mumbai`,
    description: SITE_DESCRIPTION,
    images: ["/new_geld_g_logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/new_geld_g_logo.png", type: "image/png" },
    ],
    apple: [{ url: "/new_geld_g_logo.png", type: "image/png" }],
    shortcut: "/favicon.ico?v=2",
  },
  category: "finance",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030303",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${leagueSpartan.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
