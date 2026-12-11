import { notFound } from "next/navigation"
import ProjectDetailClient from "@/components/projects/SingleProject/ProjectDetailClient"
import { getProjectForSeo } from "@/lib/project-seo"
import { getStaticProjects, withProjectMedia } from "@/data/project-media"

export function generateStaticParams() {
  return getStaticProjects().map((project) => ({ slug: project.slug }))
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params
  const project = await getProjectForSeo(slug)
  if (!project) notFound()
  return <ProjectDetailClient initialProject={withProjectMedia(project)} />
}
