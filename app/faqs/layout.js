import { createBreadcrumbs, createPageMetadata } from "@/lib/seo"
import StructuredData from "@/components/seo/StructuredData"

export const metadata = createPageMetadata(
  "Frequently Asked Questions | VersaNex",
  "Answers on AI visibility, ChatGPT recommendations, llms.txt, website fixes, and working with VersaNex.",
  "/faqs"
)

export default function PageLayout({ children }) {
  return (
    <>
      <StructuredData
        data={createBreadcrumbs([
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ])}
      />
      {children}
    </>
  )
}
