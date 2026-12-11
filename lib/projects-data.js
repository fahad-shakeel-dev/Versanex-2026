import { briefProjects } from "@/data/brief-projects"
import { getStaticProjects, withPublicProjects, withProjectMedia } from "@/data/project-media"
import { publishedProjectFilter } from "@/lib/project-seo"

export function normalizeProjectCategory(project) {
  if (project.isBriefProject) return project
  const sourceCategory = project.category?.toLowerCase() || ""
  const category =
    sourceCategory.includes("website") || sourceCategory.includes("web-develop")
      ? "websites"
      : sourceCategory.includes("ai") || sourceCategory.includes("automation")
        ? "ai-automation"
        : "custom-systems"
  return { ...project, category }
}

export async function getPublicProjectsList() {
  let dbProjects = []
  try {
    const [{ default: connectDB }, { default: Project }] = await Promise.all([
      import("@/lib/dbConnect"),
      import("@/lib/model/Projects"),
    ])
    await connectDB()
    const raw = await Project.find(publishedProjectFilter).lean()
    dbProjects = raw.map((p) => ({
      ...p,
      _id: p._id?.toString?.() || p._id,
      createdAt: p.createdAt ? p.createdAt.toISOString().split("T")[0] : null,
      updatedAt: p.updatedAt ? p.updatedAt.toISOString().split("T")[0] : null,
      deadline: p.deadline ? p.deadline.toISOString().split("T")[0] : null,
    }))
  } catch {
    // Fallback to source-managed projects if DB is unavailable.
  }

  const combined = dbProjects.length > 0 ? withPublicProjects(dbProjects) : getStaticProjects()
  const actualProjects = combined
    .map(withProjectMedia)
    .map(normalizeProjectCategory)

  const seen = new Set()
  return [...briefProjects, ...actualProjects].filter((project) => {
    const key = project.slug || project._id
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}
