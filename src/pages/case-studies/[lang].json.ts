import type { APIRoute, GetStaticPaths } from "astro"
import { getProjects } from "../../data/localizedProjects"
import { isLang, LOCALES, ui } from "../../i18n"

/**
 * Case files are fetched the first time a visitor opens a project card.
 * Keeping them out of the page HTML removes ~5.7k characters of text that no
 * visitor sees on load, plus the markup for six case panels.
 */
export const prerender = true

export const getStaticPaths: GetStaticPaths = () =>
  LOCALES.map((lang) => ({ params: { lang } }))

export const GET: APIRoute = ({ params }) => {
  const lang = isLang(params.lang) ? params.lang : "en"
  const dictionary = ui[lang]

  // Comic-treated product shots, when a public case study exists.
  const caseImages: Record<string, string> = {
    hellofund: "/case-studies/hellofund.webp",
    metareport: "/case-studies/metareport.webp",
    stacksource: "/case-studies/stacksource.webp",
    wurrlyedu: "/case-studies/wurrlyedu.webp",
  }

  // Wide product shots crop beautifully; screenshots that carry their own
  // frame are better shown at their native ratio.
  const naturalImageFit = new Set(["metareport"])

  const labels = {
    eyebrow: dictionary["modal.eyebrow"],
    challenge: dictionary["modal.challenge"],
    built: dictionary["modal.built"],
    outcome: dictionary["modal.outcome"],
    tech: dictionary["modal.tech"],
    original: dictionary["modal.original"],
    back: dictionary["modal.back"],
  }

  const cases = getProjects(lang).flatMap((project) => {
    const { slug, caseStudy } = project
    if (!slug || !caseStudy) return []

    return [
      {
        slug,
        title: project.title,
        accent: project.accent,
        href: project.href ?? null,
        tags: project.tags,
        industry: caseStudy.industry,
        tagline: caseStudy.tagline,
        challenge: caseStudy.challenge,
        solution: caseStudy.solution,
        outcome: caseStudy.outcome,
        stat: caseStudy.stat ?? null,
        linkLabel: caseStudy.linkLabel ?? null,
        image: caseImages[slug] ?? null,
        imageFit: naturalImageFit.has(slug) ? "natural" : "cover",
      },
    ]
  })

  return new Response(JSON.stringify({ labels, cases }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
}
