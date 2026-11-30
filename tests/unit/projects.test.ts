import { describe, expect, it } from "vitest"
import { projects, type ProjectVariant } from "../../src/data/projects"
import { TAG_COLORS } from "../../src/data/tagColors"

const VARIANTS: ProjectVariant[] = [
  "headline",
  "compact",
  "tall",
  "feature",
  "strip",
]

describe("project data", () => {
  it("contains at least one project", () => {
    expect(projects.length).toBeGreaterThan(0)
  })

  it("uses unique slugs", () => {
    const slugs = projects
      .map((project) => project.slug)
      .filter((slug): slug is string => Boolean(slug))

    expect(new Set(slugs).size).toBe(slugs.length)
  })

  for (const project of projects) {
    describe(project.title, () => {
      it("has the content required by every card", () => {
        expect(project.title.trim()).not.toBe("")
        expect(project.description.trim().length).toBeGreaterThan(20)
        expect(project.cta.trim()).not.toBe("")
        expect(project.tags.length).toBeGreaterThan(0)
        expect(project.span).toMatch(/^md:col-span-[1-4]$/)
        expect(VARIANTS).toContain(project.variant)
        expect(project.accent).toMatch(/^#[0-9a-f]{6}$/i)
        expect(project.bgColor).toMatch(/^#[0-9a-f]{6}$/i)
      })

      it("uses an absolute URL when it links out", () => {
        if (!project.href) return
        expect(project.href).toMatch(/^https:\/\//)
      })

      it("pairs a slug with a complete case study", () => {
        if (!project.slug) {
          expect(project.caseStudy).toBeUndefined()
          return
        }

        expect(project.slug).toMatch(/^[a-z0-9-]+$/)
        expect(project.caseStudy).toBeDefined()
        expect(project.caseStudy?.industry.trim()).not.toBe("")
        expect(project.caseStudy?.tagline.trim()).not.toBe("")
        expect(project.caseStudy?.challenge.trim().length).toBeGreaterThan(40)
        expect(project.caseStudy?.solution.length).toBeGreaterThan(0)
        expect(project.caseStudy?.outcome.length).toBeGreaterThan(0)
      })

      it("has a color token for every tag", () => {
        for (const tag of project.tags) {
          expect(TAG_COLORS[tag], `Missing color for "${tag}"`).toBeDefined()
        }
      })
    })
  }
})
