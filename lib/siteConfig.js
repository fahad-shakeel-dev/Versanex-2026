export const siteConfig = {
  name: "VersaNex",
  url: "https://www.versanex.site",
  logo: "https://www.versanex.site/android-chrome-512x512.png",
  defaultOgImage: "https://www.versanex.site/og-image.jpeg",
  description:
    "VersaNex builds fast, modern websites and web apps with Next.js and MERN for businesses in the UK, US, Gulf and Pakistan. Every site we build is ready for Google and AI search.",
  footerTagline:
    "VersaNex is a web development studio in Faisalabad, Pakistan, building fast, modern, AI-ready websites and software for growing businesses.",
  email: "support@versanex.site",
  phone: "+92 345 7707337",
  telephone: "+923457707337",
  whatsapp: "https://wa.me/923457707337",
  address: {
    locality: "Faisalabad",
    region: "Punjab",
    country: "PK",
    countryName: "Pakistan",
    display: "Faisalabad, Punjab, Pakistan",
  },
  areaServed: [
    "United Kingdom",
    "United States",
    "United Arab Emirates",
    "Saudi Arabia",
    "Pakistan",
  ],
  // Founder info intentionally hidden for now
  lastUpdated: "2026-12-10T00:00:00.000Z",
  services: [
    {
      name: "Website Design & Development",
      slug: "web-development",
      url: "https://www.versanex.site/services/web-development",
      description:
        "Fast, responsive business websites and landing pages built with Next.js, designed to turn visitors into enquiries.",
    },
    {
      name: "Custom Software & Web Apps",
      slug: "custom-software-development",
      url: "https://www.versanex.site/services/custom-software-development",
      description:
        "Booking systems, HRMS, dashboards, SaaS platforms and mobile apps, built around how your business works.",
    },
    {
      name: "Website Fixes & Speed Optimization",
      slug: "website-fixes",
      url: "https://www.versanex.site/services/website-fixes",
      description:
        "Slow pages, mobile issues, broken forms and Core Web Vitals fixed without a full rebuild.",
    },
    {
      name: "AI-Ready Websites",
      slug: "ai-visibility",
      url: "https://www.versanex.site/services/ai-visibility",
      description:
        "Clean code, structured data and answer-first content help AI assistants understand your business.",
    },
  ],
  sameAs: [
    "https://www.linkedin.com/company/versanex",
    "https://www.facebook.com/versanexinc",
    "https://www.instagram.com/versanexinc",
  ],
  knowsAbout: [
    "AI visibility",
    "Generative Engine Optimization",
    "Answer Engine Optimization",
    "Technical SEO",
    "Core Web Vitals",
    "Next.js",
    "React",
    "Web development",
  ],
  verification: {},
}

const placeholderPrefix = String.fromCharCode(84, 79, 68, 79)

export function isConfiguredValue(value) {
  return typeof value === "string" && value.trim() !== "" && !value.trim().startsWith(placeholderPrefix)
}
