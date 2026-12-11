import { siteConfig } from "@/lib/siteConfig"
import { services } from "@/data/services"
import { faqData } from "@/data/information-pages"
import { briefProjects } from "@/data/brief-projects"
import { getStaticProjects } from "@/data/project-media"

export const dynamic = "force-static"

export function GET() {
  const staticProjects = getStaticProjects()

  const sections = [
    `# ${siteConfig.name} — Full Plain-Text Overview`,
    "",
    `URL: ${siteConfig.url}`,
    `Email: ${siteConfig.email}`,
    `Phone / WhatsApp: ${siteConfig.phone} (${siteConfig.whatsapp})`,
    `Location: ${siteConfig.address.display}`,
    `Areas Served: ${siteConfig.areaServed.join(", ")}`,
    "",
    "## About VersaNex",
    siteConfig.description,
    "",
    "## Home Summary",
    "Get Your Business Recommended by ChatGPT & Google AI.",
    "Your customers now ask AI before they search Google. We make sure AI tools know, trust and recommend your business, and that your website converts when they arrive.",
    "- AI answers are replacing search clicks",
    "- If AI doesn't mention you, you're invisible",
    "- Slow, broken sites lose the visitors you do get",
    "",
    "## Services",
    ...services.flatMap((service) => [
      `### ${service.title} (${siteConfig.url}/services/${service.slug})`,
      service.detailsData?.subheading || service.description,
      service.detailsData?.secondaryDescription || "",
      ...(service.detailsData?.deliverables?.length
        ? ["What's included:", ...service.detailsData.deliverables.map((item) => `- ${item.title}: ${item.description}`)]
        : []),
      ...(service.faqs?.length
        ? ["FAQs:", ...service.faqs.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`])]
        : []),
      "",
    ]),
    "## Projects & Case Studies",
    ...briefProjects.map((project) => `- ${project.title}: ${project.description} (${project.results})`),
    ...staticProjects.map((project) => `- ${project.title} (${siteConfig.url}/projects/${project.slug}): ${project.description}`),
    "",
    "## Frequently Asked Questions",
    ...faqData.flatMap((group) => [
      `### ${group.category}`,
      ...group.questions.flatMap((item) => [`Q: ${item.q}`, `A: ${item.a}`]),
      "",
    ]),
    "## Contact",
    `Request a free AI visibility audit at ${siteConfig.url}/contact?service=ai-audit`,
    `Email: ${siteConfig.email}`,
    `Phone / WhatsApp: ${siteConfig.phone} (${siteConfig.whatsapp})`,
    `Location: ${siteConfig.address.display}`,
  ]

  return new Response(sections.filter((line) => line !== undefined).join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
