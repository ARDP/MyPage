import type { Lang } from "../i18n/ui"
import { projects, type Project } from "./projects"
import { projectTranslationsEs } from "./projects.es"

/**
 * Projects for the requested edition. English comes straight from the source
 * list; Spanish overlays the prose and keeps every structural field intact, so
 * layout, colours, links and case-study slugs can never diverge between editions.
 */
export function getProjects(lang: Lang): Project[] {
  if (lang === "en") return projects

  return projects.map((project) => {
    const translation = projectTranslationsEs[project.title]
    if (!translation) return project

    return {
      ...project,
      description: translation.description,
      cta: translation.cta,
      caseStudy: translation.caseStudy ?? project.caseStudy,
    }
  })
}
