import "./globals.css";
import GoogleAnalytics from '@/components/GoogleAnalytics'
import MetaAnalytics from "@/components/MetaAnalytics";
import WhatsappButton from '@/components/WhatsappButton'
import CookieBaner from '@/components/CookieBanner'
import LenisProvider from '@/components/LenisProvider'

import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, createSiteWideGraph, serializeJsonLd } from "@/lib/seo";
import { isConfiguredValue, siteConfig } from "@/lib/siteConfig";
import { mediaUrl } from "@/lib/media-url";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: siteConfig.name,
  verification: {
    ...(isConfiguredValue(siteConfig.verification.google) ? { google: siteConfig.verification.google } : {}),
    ...(isConfiguredValue(siteConfig.verification.bing) ? { other: { "msvalidate.01": siteConfig.verification.bing } } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [
      { url: mediaUrl("/favicon-16x16.png"), sizes: "16x16", type: "image/png" },
      { url: mediaUrl("/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
      { url: mediaUrl("/favicon.ico") },
    ],
    apple: [
      { url: mediaUrl("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "manifest",
        url: "/site.webmanifest",
      },
      {
        rel: "android-chrome",
        url: mediaUrl("/android-chrome-192x192.png"),
        sizes: "192x192",
      },
      {
        rel: "android-chrome",
        url: mediaUrl("/android-chrome-512x512.png"),
        sizes: "512x512",
      },
    ],
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: siteConfig.defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — AI Visibility, Websites & Software`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@VersaNex",
    images: [siteConfig.defaultOgImage],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preload" href="/fonts/geist-sans-v1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/geist-mono-v1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(createSiteWideGraph()) }}
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <MetaAnalytics/>
        <GoogleAnalytics/>
        <LenisProvider>{children}</LenisProvider>
        <CookieBaner/>
        <WhatsappButton/>
      </body>
    </html>
  );
}
