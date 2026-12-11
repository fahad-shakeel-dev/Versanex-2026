import { notFound } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ServiceHero from "@/components/services/service-hero"
import ServiceAboutSection from "@/components/services/service-about"
import ServiceDetailsSection from "@/components/services/services-detail"
import WorksSection from "@/components/services/service-projects"
import DesignProcessSection from "@/components/services/services-design-process"
import FAQSection from "@/components/services/service-faq"
import { allServiceSlugs, getServiceBySlug } from "@/data/services"

export const dynamicParams = false

export function generateStaticParams() {
  return allServiceSlugs.map((slug) => ({ slug }))
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f4f4f5]">
        <ServiceHero service={service} />
        <ServiceAboutSection text={service.aboutData?.aboutText} images={service.aboutData?.images?.length ? service.aboutData.images : undefined} serviceTitle={service.title} />
        <ServiceDetailsSection serviceData={service.detailsData} />
        <WorksSection projects={service.projectsData} />
        <DesignProcessSection steps={service.processData} />
        <FAQSection
          faqs={service.faqs}
          ctaHref={service.ctaHref || "/contact"}
          ctaLabel={service.ctaLabel || "Contact Us"}
        />
      </main>
      <Footer />
    </>
  )
}
