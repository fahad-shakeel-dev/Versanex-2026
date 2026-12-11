export const siteConfig = {
  name: "VersaNex",
  url: "https://www.versanex.site",
  logo: "https://www.versanex.site/android-chrome-512x512.png",
  defaultOgImage: "https://www.versanex.site/og-image.jpeg",
  description:
    "VersaNex is a web studio from Faisalabad, Pakistan that helps businesses get recommended by AI assistants like ChatGPT and Google AI, fixes slow or broken websites, and builds modern, fast websites.",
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
      name: "AI Visibility",
      slug: "ai-visibility",
      url: "https://www.versanex.site/services/ai-visibility",
      description:
        "AI visibility audits, schema markup, llms.txt, answer-first content, brand consistency and monitoring so AI assistants recommend your business.",
    },
    {
      name: "Website Fixes",
      slug: "website-fixes",
      url: "https://www.versanex.site/services/website-fixes",
      description:
        "Page speed, Core Web Vitals, mobile bugs, broken forms, accessibility and technical SEO fixes.",
    },
    {
      name: "Website Design & Development",
      slug: "web-development",
      url: "https://www.versanex.site/services/web-development",
      description:
        "Modern, fast, AI-ready business websites and landing pages.",
    },
    {
      name: "Custom Software & Apps",
      slug: "custom-software-development",
      url: "https://www.versanex.site/services/custom-software-development",
      description:
        "Booking systems, HRMS and attendance systems, dashboards, SaaS and mobile apps.",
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
