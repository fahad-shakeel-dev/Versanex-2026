import { mediaUrl } from "@/lib/media-url"
import { siteConfig, isConfiguredValue } from "@/lib/siteConfig"

export const SITE_URL = siteConfig.url
export const SITE_TITLE = "VersaNex | Web Development Studio \u2013 Fast, AI-Ready Websites"
export const SITE_DESCRIPTION = siteConfig.description

export function absoluteUrl(path) {
  return new URL(mediaUrl(path), SITE_URL).href
}

export function metaTitle(value, fallback = SITE_TITLE) {
  const text = String(value || "").replace(/\s+/g, " ").trim()
  if (!text) return fallback
  if (text.length <= 60) return text
  const suffix = ` | ${siteConfig.name}`
  if (text.endsWith(suffix)) {
    const maxBase = 60 - suffix.length
    const base = text.slice(0, text.length - suffix.length)
    const trimmed = base.slice(0, maxBase).replace(/\s+\S*$/, "").trim() || base.slice(0, maxBase).trim()
    return `${trimmed}${suffix}`
  }
  return text.slice(0, 57).replace(/\s+\S*$/, "") + "..."
}

// Keep database HTML out of snippets without changing the displayed project copy.
export function metaDescription(value, fallback = SITE_DESCRIPTION) {
  const text = String(value || "").replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim()
  if (!text) return fallback.length <= 155 ? fallback : fallback.slice(0, 152).replace(/\s+\S*$/, "") + "..."
  return text.length <= 155 ? text : text.slice(0, 152).replace(/\s+\S*$/, "") + "..."
}

export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c")
}

export function createBreadcrumbs(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: absoluteUrl(path),
    })),
  }
}

export function createSiteWideGraph() {
  const organization = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: siteConfig.name,
    ...(isConfiguredValue(siteConfig.legalName) ? { legalName: siteConfig.legalName } : {}),
    url: SITE_URL,
    logo: siteConfig.logo,
    image: siteConfig.logo,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.telephone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Country", name })),
    ...(isConfiguredValue(siteConfig.foundingDate) ? { foundingDate: siteConfig.foundingDate } : {}),
    sameAs: siteConfig.sameAs.filter(isConfiguredValue),
    knowsAbout: siteConfig.knowsAbout,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${siteConfig.name} Services`,
      itemListElement: siteConfig.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: service.url,
        },
      })),
    },
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: siteConfig.name,
        url: SITE_URL,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  }
}

export function createPageMetadata(title, description, path, image) {
  const resolvedTitle = metaTitle(title)
  const resolvedDescription = metaDescription(description)
  const images = image?.url ? [{ ...image, url: absoluteUrl(image.url) }] : [
    { url: siteConfig.defaultOgImage, width: 1200, height: 630, alt: `${siteConfig.name} — AI Visibility, Websites & Software` },
  ]
  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: resolvedTitle, description: resolvedDescription, url: absoluteUrl(path), siteName: siteConfig.name, type: "website", locale: "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title: resolvedTitle, description: resolvedDescription, images: images.map(({ url, alt }) => ({ url, alt })) },
  }
}
