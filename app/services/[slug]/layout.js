import { notFound } from "next/navigation"
import { getServiceBySlug } from "@/data/services"
import { absoluteUrl, createBreadcrumbs, createPageMetadata, SITE_URL } from "@/lib/seo"
import { siteConfig } from "@/lib/siteConfig"
import StructuredData from "@/components/seo/StructuredData"

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()
  const title = service.seoTitle || `${service.title} | ${siteConfig.name}`
  const description = service.seoDescription || service.description
  return createPageMetadata(title, description, "/services/" + service.slug)
}

export default async function ServiceLayout({ children, params }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()
  const path = "/services/" + service.slug
  const serviceFaqs = Array.isArray(service.faqs) ? service.faqs : []

  return (
    <>
      <StructuredData
        data={createBreadcrumbs([
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
          { name: service.title, path },
        ])}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": absoluteUrl(path) + "#service",
          url: absoluteUrl(path),
          name: service.title,
          description: service.description,
          serviceType: service.title,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Country", name })),
        }}
      />
      {serviceFaqs.length > 0 && (
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: serviceFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
      )}
      {children}
    </>
  )
}
