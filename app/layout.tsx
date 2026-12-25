
import "@mantine/core/styles.css";
import {
  MantineProvider,
  ColorSchemeScript,
} from "@mantine/core";
import { Inter } from "next/font/google";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://www.fastzlive.com";
const ADSENSE_ID = "ca-pub-5756627572619910";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Fastzlive",
    template: "%s | Fastzlive",
  },

  description:
    "Fastzlive brings you the latest breaking news, live updates, India news, world news, politics, business, technology, sports, entertainment, education, crime, agriculture and local headlines. Stay informed with timely news and important updates from India and around the world.",

  applicationName: "Fastzlive",

  keywords: [
    "Fastzlive",
    "Fastzlive.com",
    "Fastzlive News",
    "Fastzlive Hindi News",
    "breaking news",
    "latest news",
    "India news",
    "live news updates",
    "Hindi news",
    "world news",
    "politics news",
    "business news",
    "technology news",
    "sports news",
    "Haryana news",
    "Rajasthan news",
    "education news",
    "agriculture news",
    "national news",
    "international news",
    "today news",
    "latest Hindi news",
    "India breaking news",
    "live Hindi news",
    "top news headlines",
    "current affairs",
    "government news",
    "election news",
    "crime news",
    "entertainment news",
    "Bollywood news",
    "health news",
    "weather news",
    "viral news",
    "local news",
    "Delhi news",
    "Punjab news",
    "Uttar Pradesh news",
    "Sirsa news",
    "Indian politics",
    "stock market news",
    "economy news",
    "startup news",
    "science news",
    "AI news",
    "mobile technology news",
    "cricket news",
    "football news",
    "IPL news",
    "exam results",
    "government jobs",
    "job updates",
    "school news",
    "college news",
    "university news",
    "farmer news",
    "crop news",
    "mandi rates",
    "monsoon updates",
    "online news India",
    "Fastzlive Breaking News",
    "Fastzlive India",
    "Fastzlive Live News",
    "Fastzlive Latest News",
    "Fastzlive Headlines",
    "Fastzlive Haryana News",
    "Fastzlive Rajasthan News",
    "Fastzlive Digital News",
    "Fastzlive Hindi Samachar",
  ],

  authors: [{ name: "Fastzlive" }],
  creator: "Fastzlive",
  publisher: "Fastzlive",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "DhopHBOe3L8-ZxR5RzpTmYtl-qREqHPyCHufRqdT72E",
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

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Fastzlive",
    title: "Fastzlive - Breaking News & Live Updates",
    description:
      "Read the latest breaking news, India news, world news, politics, business, technology, sports and local updates on Fastzlive.",
    images: [
      {
        url: "/fastz.png",
        width: 512,
        height: 512,
        alt: "Fastzlive News",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Fastzlive - Breaking News & Live Updates",
    description:
      "Get the latest breaking news and live updates from India and around the world with Fastzlive.",
    images: ["/fastz.png"],
  },

  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },

  category: "news",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <head>
        <ColorSchemeScript />

        {/* Google AdSense Verification */}
        <meta
          name="google-adsense-account"
          content={ADSENSE_ID}
        />

        {/* Bing Webmaster Verification */}
        <meta
          name="msvalidate.01"
          content="D8637ABD40A906283CD53357F69E615A"
        />
      </head>

      <body className={inter.className}>
        <MantineProvider defaultColorScheme="light">
          {children}
        </MantineProvider>

        {/* Google AdSense Code Snippet */}
        <Script
          id="google-adsense"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
