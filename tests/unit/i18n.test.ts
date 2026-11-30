import { describe, expect, it } from "vitest"
import { experienceRoles } from "../../src/data/experience"
import { fallbackJokes } from "../../src/data/jokes"
import { getProjects } from "../../src/data/localizedProjects"
import { projects } from "../../src/data/projects"
import { projectTranslationsEs } from "../../src/data/projects.es"
import {
  getLangFromPath,
  localizedPath,
  translate,
  useI18n,
} from "../../src/i18n"
import { LOCALES, ui, type Lang } from "../../src/i18n/ui"

const placeholders = (value: string): string[] =>
  Array.from(value.matchAll(/\{(\w+)\}/g), (match) => match[1]).sort()

describe("dictionaries", () => {
  it("covers the same keys in every locale", () => {
    const en = Object.keys(ui.en).sort()
    const es = Object.keys(ui.es).sort()

    expect(es).toEqual(en)
  })

  it("has no empty strings and matching placeholders", () => {
    for (const key of Object.keys(ui.en) as (keyof typeof ui.en)[]) {
      for (const lang of LOCALES) {
        const value = ui[lang][key]
        expect(value.trim(), `${lang}.${key} is empty`).not.toBe("")
      }

      expect(
        placeholders(ui.es[key]),
        `${key} placeholders drifted between locales`,
      ).toEqual(placeholders(ui.en[key]))
    }
  })

  it("keeps technical names untranslated", () => {
    // These appear verbatim in both editions by design.
    for (const needle of ["React", "Node.js", ".NET", "AWS"]) {
      expect(ui.en["about.body"]).toContain(needle)
      expect(ui.es["about.body"]).toContain(needle)
    }
  })
})

describe("translate", () => {
  it("fills known placeholders and leaves unknown ones intact", () => {
    expect(
      translate("es", "projects.readCaseAria", { title: "Daka", tags: "X" }),
    ).toBe("Leer el caso de Daka. Tecnologías: X.")
    expect(translate("en", "modal.eyebrow", { industry: "Sports" })).toBe(
      "Sports · Case Study",
    )
    expect(translate("en", "projects.sticker", { nope: "x" })).toBe(
      "Selected Work ✦",
    )
  })
})

describe("routing helpers", () => {
  it("detects the edition from the path", () => {
    expect(getLangFromPath("/")).toBe("en")
    expect(getLangFromPath("/es")).toBe("es")
    expect(getLangFromPath("/es/")).toBe("es")
    expect(getLangFromPath("/style-lab")).toBe("en")
    expect(getLangFromPath("/es/style-lab")).toBe("es")
  })

  it("maps a page to its counterpart", () => {
    expect(localizedPath("en", "/")).toBe("/")
    expect(localizedPath("es", "/")).toBe("/es/")
    expect(localizedPath("en", "/es/")).toBe("/")
    expect(localizedPath("es", "/es/")).toBe("/es/")
    expect(localizedPath("es", "/style-lab")).toBe("/es/style-lab")
    expect(localizedPath("en", "/es/style-lab")).toBe("/style-lab")
  })

  it("resolves the locale context of a page", () => {
    const es = useI18n({
      currentLocale: "es",
      url: new URL("https://x.dev/es/"),
    })
    expect(es.lang).toBe("es")
    expect(es.otherLang).toBe("en")
    expect(es.path("en")).toBe("/")
    expect(es.t("contact.heading")).toBe("Contacto")

    const fallback = useI18n({ url: new URL("https://x.dev/es/") })
    expect(fallback.lang).toBe("es")

    const unknown = useI18n({
      currentLocale: "fr",
      url: new URL("https://x.dev/"),
    })
    expect(unknown.lang).toBe("en")
  })
})

describe("Spanish project overlay", () => {
  it("translates every project", () => {
    for (const project of projects) {
      const overlay = projectTranslationsEs[project.title]
      expect(overlay, `Missing Spanish copy for ${project.title}`).toBeDefined()
      expect(overlay.description.trim().length).toBeGreaterThan(20)
      expect(overlay.cta.trim()).not.toBe("")
    }
  })

  it("has no orphan translations", () => {
    const titles = new Set(projects.map((project) => project.title))
    for (const title of Object.keys(projectTranslationsEs)) {
      expect(
        titles.has(title),
        `"${title}" has Spanish copy but no project`,
      ).toBe(true)
    }
  })

  it("keeps structure intact and only swaps prose", () => {
    const es = getProjects("es")
    expect(es).toHaveLength(projects.length)

    es.forEach((project, index) => {
      const source = projects[index]
      expect(project.slug).toBe(source.slug)
      expect(project.href).toBe(source.href)
      expect(project.accent).toBe(source.accent)
      expect(project.span).toBe(source.span)
      expect(project.variant).toBe(source.variant)
      expect(project.tags).toEqual(source.tags)
      expect(project.cta).not.toBe(source.cta)
    })

    expect(getProjects("en")).toBe(projects)
    expect(getProjects("es")[0].description).toContain(
      "incidencias de arquitectura",
    )
  })

  it("translates case studies for every slugged project", () => {
    const withCases = getProjects("es").filter((project) => project.caseStudy)
    expect(withCases.length).toBeGreaterThan(0)

    for (const project of withCases) {
      expect(project.caseStudy?.challenge.length).toBeGreaterThan(40)
      expect(project.caseStudy?.solution.length).toBeGreaterThan(0)
      expect(project.caseStudy?.outcome.length).toBeGreaterThan(0)
    }
  })
})

describe("experience ledger", () => {
  it("keeps both editions in step", () => {
    expect(experienceRoles.es).toHaveLength(experienceRoles.en.length)

    experienceRoles.es.forEach((role, index) => {
      const source = experienceRoles.en[index]
      expect(role.company).toBe(source.company)
      expect(role.accent).toBe(source.accent)
      expect(role.tags).toEqual(source.tags)
      expect(role.title.trim()).not.toBe("")
      expect(role.summary.trim().length).toBeGreaterThan(20)
      expect(role.period).toMatch(/\b(Mar|Feb|Jun)\b/)
    })
  })
})

describe("jokes", () => {
  it("ships a non-empty set per edition", () => {
    for (const lang of LOCALES) {
      expect(fallbackJokes[lang].length).toBeGreaterThanOrEqual(3)
      for (const joke of fallbackJokes[lang]) {
        expect(joke.trim().length).toBeGreaterThan(20)
      }
    }
  })
})

describe("locale coverage", () => {
  it("has a route for every non-default locale", () => {
    const langs: Lang[] = [...LOCALES]
    expect(langs).toEqual(["en", "es"])
  })
})
