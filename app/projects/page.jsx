import ProjectsPageClient from "@/components/projects/ProjectsPageClient"
import StructuredData from "@/components/seo/StructuredData"
import { getPublicProjectsList } from "@/lib/projects-data"
import { absoluteUrl, createBreadcrumbs } from "@/lib/seo"

export const dynamic = "force-dynamic"

export default async function PortfolioPage() {
  const initialProjects = await getPublicProjectsList()

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "VersaNex Projects",
    itemListElement: initialProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url: project.isBriefProject
          ? absoluteUrl(`/projects#${project.slug}`)
          : absoluteUrl(`/projects/${encodeURIComponent(project.slug)}`),
      },
    })),
  }

  return (
    <>
      <StructuredData
        data={createBreadcrumbs([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <StructuredData data={itemListSchema} />
      <ProjectsPageClient initialProjects={initialProjects} />
    </>
  )
}
