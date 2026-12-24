import type { Metadata } from "next";
import { Cinzel, IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import { preconnect, prefetchDNS } from "react-dom";
import { DEFAULT_OG_ASSET, resolveOgImageUrl, SITE_URL } from "@/lib/seo";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

const defaultOgImage = resolveOgImageUrl(DEFAULT_OG_ASSET);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Nirbhaya Geotech Engineering Company Pvt. Ltd. | Engineering, Architecture & Construction",
    template: "%s | Nirbhaya Geotech Engineering",
  },
  description:
    "Integrated engineering, architecture and construction consultancy in Birtamode-4, Jhapa. Soil testing, structural analysis, architectural planning, 3D visualization, planning with DPR, estimating, valuation, surveying and construction supervision.",
  keywords: [
    "Nirbhaya Geotech",
    "soil testing Birtamode",
    "soil testing Jhapa",
    "माटो परीक्षण",
    "geotechnical engineering Nepal",
    "structural engineering Jhapa",
    "NBC 105:2020 structural design",
    "architectural drawing Birtamode",
    "3D house design Jhapa",
    "property valuation Birtamode",
    "land surveying Jhapa",
    "DPR consultancy eastern Nepal",
    "construction consultancy Birtamode",
  ],
  openGraph: {
    type: "website",
    locale: "en_NP",
    siteName: "Nirbhaya Geotech Engineering",
    url: SITE_URL,
    title:
      "Nirbhaya Geotech Engineering Company Pvt. Ltd. | Engineering, Architecture & Construction",
    description:
      "Integrated engineering, architecture and construction consultancy in Birtamode-4, Jhapa — soil testing, structural analysis, architecture, 3D design, DPR, estimating, valuation and surveying.",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_ASSET.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Nirbhaya Geotech Engineering Company Pvt. Ltd. | Engineering, Architecture & Construction",
    description:
      "Integrated engineering, architecture and construction consultancy in Birtamode-4, Jhapa, Nepal.",
    images: [defaultOgImage],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const mediaCdnUrl = process.env.NEXT_PUBLIC_AWS_MEDIA_CDN_URL;
  if (mediaCdnUrl) {
    preconnect(mediaCdnUrl, { crossOrigin: "anonymous" });
    prefetchDNS(mediaCdnUrl);
  }
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cinzel.variable} ${sourceSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0A0A0A] font-sans selection:bg-[#E10600] selection:text-white">
        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
