import {
  LOCALES,
  defaultLang,
  languageNames,
  ui,
  type Lang,
  type UIKey,
} from "./ui"

export { LOCALES, defaultLang, languageNames, ui }
export type { Lang, UIKey }

/** Anything that looks like an Astro page or component context. */
export interface LocaleContext {
  currentLocale?: string
  url: URL
}

export function isLang(value: unknown): value is Lang {
  return (
    typeof value === "string" && (LOCALES as readonly string[]).includes(value)
  )
}

/** "/es/…" is Spanish; everything else falls back to the default edition. */
export function getLangFromPath(pathname: string): Lang {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : defaultLang
}

export function resolveLang(locale?: string | null, pathname = "/"): Lang {
  return isLang(locale) ? locale : getLangFromPath(pathname)
}

/**
 * Same page, other edition. Only "/" and "/es/" exist today, but this keeps
 * working if more pages are added later.
 */
export function localizedPath(target: Lang, pathname = "/"): string {
  const bare =
    pathname === "/es" || pathname === "/es/"
      ? "/"
      : pathname.startsWith("/es/")
        ? pathname.slice(3)
        : pathname

  const path = bare.startsWith("/") ? bare : `/${bare}`

  if (target === defaultLang) return path
  return path === "/" ? "/es/" : `/es${path}`
}

/** Fills `{name}` placeholders; unknown placeholders are left untouched. */
export function translate(
  lang: Lang,
  key: UIKey,
  vars?: Record<string, string | number>,
): string {
  const template = ui[lang][key] ?? ui[defaultLang][key]

  if (!vars) return template

  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name)
      ? String(vars[name])
      : match,
  )
}

/**
 * The one entry point components use:
 *
 *   const { t, lang } = useI18n(Astro)
 */
export function useI18n(context: LocaleContext) {
  const lang = resolveLang(context.currentLocale, context.url.pathname)

  return {
    lang,
    t: (key: UIKey, vars?: Record<string, string | number>) =>
      translate(lang, key, vars),
    path: (target: Lang) => localizedPath(target, context.url.pathname),
    otherLang: (lang === "es" ? "en" : "es") as Lang,
  }
}
