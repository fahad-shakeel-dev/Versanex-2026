import { absoluteUrl, createBreadcrumbs, createPageMetadata, SITE_URL } from "@/lib/seo"
import { siteConfig } from "@/lib/siteConfig"
import StructuredData from "@/components/seo/StructuredData"

export const metadata = createPageMetadata(
  "Contact VersaNex | Free AI Visibility Audit",
  "Request a free AI visibility audit or discuss website fixes, a new website, or custom software with VersaNex.",
  "/contact"
)

export default function PageLayout({ children }) {
  return (
    <>
      <StructuredData
        data={createBreadcrumbs([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${absoluteUrl("/contact")}#webpage`,
          url: absoluteUrl("/contact"),
          name: `Contact ${siteConfig.name}`,
          description:
            "Request a free AI visibility audit or discuss website fixes, a new website, or custom software with VersaNex.",
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      {children}
    </>
  )
}
