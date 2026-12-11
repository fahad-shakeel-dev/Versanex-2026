import { siteConfig } from "@/lib/siteConfig"

export const dynamic = "force-static"

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description} We work with clients in the UK, US, Gulf and Pakistan.`,
    "",
    "## Services",
    ...siteConfig.services.map((service) => `- [${service.name}](${service.url}): ${service.description}`),
    "",
    "## Who we work with",
    "Clinics, law firms, real estate, SaaS startups, e-commerce brands and local service businesses.",
    "",
    "## Work",
    `- [Projects](${siteConfig.url}/projects): Booking system for a UK wellness clinic, AI cold-calling platform, white-label agency SaaS, biometric attendance kiosks, distribution management system.`,
    "",
    "## Company",
    `- [About](${siteConfig.url}/about)`,
    `- [FAQ](${siteConfig.url}/faqs)`,
    `- [Contact](${siteConfig.url}/contact): ${siteConfig.email} · WhatsApp ${siteConfig.phone}`,
  ]

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
