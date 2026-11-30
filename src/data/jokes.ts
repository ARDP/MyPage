import type { Lang } from "../i18n/ui"

/**
 * Offline jokes. The remote joke API only serves English, so the Spanish
 * edition always uses this curated list instead of machine-translated punchlines.
 */
export const fallbackJokes: Record<Lang, string[]> = {
  en: [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "I would tell you a UDP joke, but you might not get it.",
    "A SQL query walks into a bar, walks up to two tables and asks: “Can I join you?”",
    "Why did the developer go broke? Because he used up all his cache.",
  ],
  es: [
    "¿Por qué los programadores prefieren el modo oscuro? Porque la luz atrae bugs.",
    "Te contaría un chiste de UDP, pero puede que no te llegue.",
    "Una consulta SQL entra a un bar, se acerca a dos mesas y pregunta: «¿Puedo unirme?».",
    "¿Por qué el desarrollador se quedó sin dinero? Porque agotó toda su caché.",
  ],
}
