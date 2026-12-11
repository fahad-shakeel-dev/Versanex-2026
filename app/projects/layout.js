import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata(
  "Projects & Case Studies | VersaNex",
  "Explore VersaNex projects and case studies across AI automation, booking systems, custom software, SaaS, and websites.",
  "/projects"
)

export default function PageLayout({ children }) {
  return children
}
