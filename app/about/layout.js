import {
  absoluteUrl,
  createBreadcrumbs,
  createPageMetadata,
  SITE_URL,
} from "@/lib/seo"
import { siteConfig } from "@/lib/siteConfig"
import StructuredData from "@/components/seo/StructuredData"

export const metadata = createPageMetadata(
  "About VersaNex | Web Studio",
  siteConfig.description,
  "/about"
)

export default function PageLayout({ children }) {
  return (
    <>
      <StructuredData
        data={createBreadcrumbs([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${absoluteUrl("/about")}#webpage`,
          url: absoluteUrl("/about"),
          name: `About ${siteConfig.name}`,
          description: siteConfig.description,
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      {children}
    </>
  )
}
