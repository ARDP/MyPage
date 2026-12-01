/**
 * Every visitor-facing string that lives in the page chrome.
 * `en` is the source of truth: adding a key there makes TypeScript demand it
 * in `es`, so the two editions can never silently drift apart.
 *
 * Placeholders use `{name}` and are filled in by `translate()` in ./index.ts.
 */

export const LOCALES = ["en", "es"] as const
export type Lang = (typeof LOCALES)[number]
export const defaultLang: Lang = "en"

export const languageNames: Record<Lang, string> = {
  en: "English",
  es: "Español",
}

const en = {
  "meta.title": "Alexandrei Delgadillo — Full Stack Developer",
  "meta.description":
    "Portfolio of Alexandrei Delgadillo, a full stack developer with 11 years of experience building scalable web applications with React, TypeScript, Node.js, .NET/C#, and AWS.",
  "meta.ogAlt": "Alexandrei Delgadillo — Full Stack Developer portfolio",

  "base.skipLink": "Skip to content",

  "chrome.language": "Language",
  "chrome.theme": "Color theme",
  "chrome.day": "Day theme",
  "chrome.night": "Night theme",

  "hero.role": "Full Stack Developer",
  "hero.scroll": "Keep scrolling",
  "hero.contents": "In this issue",
  "hero.stack": "React · Node · .NET",
  "hero.dogFart": "Poke the dachshund — it might surprise you",
  "hero.dogFartPuff": "Pffft!",

  "nav.next": "Next",
  "nav.top": "Top",
  "nav.nextAria": "Go to the next section: {section}",
  "nav.topAria": "Back to top",
  "nav.hero": "Cover",
  "nav.about": "About & Skills",
  "nav.experience": "Work Experience",
  "nav.projects": "Projects",
  "nav.contact": "Contact",

  "hire.title": "AVAILABLE FOR HIRE",
  "hire.cta": "Contact Me ↗",
  "hire.stampTop": "APPROVED BY THE",
  "hire.stampBottom": "DACHSHUND DESK",

  "about.sticker": "Editorial ✦",
  "about.heading": "Editorial: About the Author",
  "about.headingA": "About the",
  "about.headingB": "Author",
  "about.hintA": "The human behind",
  "about.hintB": "the résumé",
  "about.body":
    "Information Engineer with 11 years of experience designing, building, and maintaining scalable full-stack web applications. Specialized in React.js, TypeScript, Node.js, and .NET/C# with advanced hands-on experience in AWS cloud environments. Proven track record leading front-end architecture, mentoring developers, and collaborating with international remote teams in English and Spanish.",

  "about.bubble": "Who are you?",
  "about.caption": "No. 11 — the author, in his natural habitat.",

  "skills.sticker": "The Stack ✦",
  "skills.heading": "Skills",
  "skills.note": "the crossroads",
  "skills.also": "Also:",
  "skills.list":
    "Angular, Blazor, C#, SQL Server, MongoDB, MySQL, Azure, GCP, Docker, Hasura, Prisma, Python.",

  "experience.sticker": "The Record ✦",
  "experience.heading": "Career Ledger",
  "experience.headingA": "Career",
  "experience.headingB": "Ledger",
  "experience.hintA": "Eleven years,",
  "experience.hintB": "five entries",
  "experience.educationLabel": "Education:",
  "experience.education": "Information Engineering — UNITEC (2010–2015)",
  "experience.languagesLabel": "Languages:",
  "experience.languages": "Spanish (native) · English (B2–C1) · German (A1)",

  "projects.sticker": "Selected Work ✦",
  "projects.headingA": "Projects",
  "projects.amp": "&",
  "projects.headingB": "Experience",
  "projects.hintA": "Tap a card",
  "projects.hintB": "for the short version",
  "projects.readCase": "Read Case",
  "projects.readCaseStudy": "Read Case Study",
  "projects.readCaseAria": "Read the {title} case study. Technologies: {tags}.",
  "projects.endKicker": "To be continued ✦",
  "projects.endHeading": "The End",
  "projects.endBody":
    "That's the wall. Every panel hides a full case file — or just ask me.",
  "projects.endCta": "Get in touch",

  "modal.dialog": "Project case study",
  "modal.dialogFor": "{title} case study",
  "modal.projectFallback": "Project",
  "modal.stamp": "Case File / Selected Work",
  "modal.close": "Close ✕",
  "modal.closeAria": "Close case study",
  "modal.eyebrow": "{industry} · Case Study",
  "modal.challenge": "The Challenge",
  "modal.built": "What I Built",
  "modal.outcome": "The Outcome",
  "modal.tech": "Tech & Scope",
  "modal.original": "Open original case study ↗",
  "modal.back": "Back to projects",
  "modal.loading": "Opening the case file…",
  "modal.error": "That case file could not be loaded. Try again.",

  "contact.heading": "Contact",
  "contact.direct": "// Direct Line",
  "contact.network": "// Network",
  "contact.kettle": "the kettle's on.",
  "contact.ps": "p.s. email is the fastest way in.",
  "contact.form.label": "// Send a Message",
  "contact.form.hint":
    "I read every message and reply within a couple of days.",
  "contact.form.doodle": "beep. say hi.",
  "contact.form.name": "Name",
  "contact.form.email": "Email",
  "contact.form.message": "Message",
  "contact.form.send": "Send",
  "contact.form.sending": "Sending…",
  "contact.form.success": "Message sent. I'll reply within a couple of days.",
  "contact.form.error": "Couldn't send that. Email me directly instead.",
  "contact.form.rate":
    "Too many messages from this browser. Try later or email me directly.",
  "contact.form.invalidName": "Add your name (at least 2 characters).",
  "contact.form.invalidEmail": "That email address doesn't look right.",
  "contact.form.invalidMessage":
    "Message should be 10–2000 characters with at most one link.",
  "contact.form.subject": "New message from your portfolio",
  "contact.form.fallbackNote": "The form is off duty — email still works.",
  "contact.form.fallbackCta": "Email me",

  "laugh.heading": "Daily Laugh",

  "coupon.limited": "Limited time",
  "coupon.title": "TECH CONSULT",
  "coupon.session": "30 MIN SESSION",
  "coupon.pet": "Pet the dachshund",
  "coupon.petHint": "Pet me ✦",

  "footer.location": "Valencia, VE",
  "footer.volume": "Vol. 1 · 11-Year Edition",
  "footer.page": "Page 01 · 2026",

  "notFound.title": "404 — Page Not Found | Alexandrei Delgadillo",
  "notFound.description":
    "This page never made it to print. Head back to the front page.",
  "notFound.badge": "Extra! Extra!",
  "notFound.body": "This story never made it to print.",
  "notFound.cta": "Back to the front page ↗",
} as const

export type UIKey = keyof typeof en
export type Dictionary = Record<UIKey, string>

const es: Dictionary = {
  "meta.title": "Alexandrei Delgadillo — Desarrollador Full Stack",
  "meta.description":
    "Portafolio de Alexandrei Delgadillo, desarrollador full stack con 11 años de experiencia creando aplicaciones web escalables con React, TypeScript, Node.js, .NET/C# y AWS.",
  "meta.ogAlt":
    "Portafolio de Alexandrei Delgadillo — Desarrollador Full Stack",

  "base.skipLink": "Ir al contenido",

  "chrome.language": "Idioma",
  "chrome.theme": "Tema de color",
  "chrome.day": "Tema de día",
  "chrome.night": "Tema de noche",

  "hero.role": "Desarrollador Full Stack",
  "hero.scroll": "Sigue bajando",
  "hero.contents": "En esta edición",
  "hero.stack": "React · Node · .NET",
  "hero.dogFart": "Toca al perro salchicha — puede sorprenderte",
  "hero.dogFartPuff": "¡Pfff!",

  "nav.next": "Siguiente",
  "nav.top": "Arriba",
  "nav.nextAria": "Ir a la siguiente sección: {section}",
  "nav.topAria": "Volver arriba",
  "nav.hero": "Portada",
  "nav.about": "Sobre mí y habilidades",
  "nav.experience": "Experiencia laboral",
  "nav.projects": "Proyectos",
  "nav.contact": "Contacto",

  "hire.title": "DISPONIBLE PARA CONTRATAR",
  "hire.cta": "Contáctame ↗",
  "hire.stampTop": "APROBADO POR LA",
  "hire.stampBottom": "MESA DACHSHUND",

  "about.sticker": "Editorial ✦",
  "about.heading": "Editorial: Sobre el Autor",
  "about.headingA": "Sobre el",
  "about.headingB": "Autor",
  "about.hintA": "La persona detrás",
  "about.hintB": "del currículum",
  "about.body":
    "Ingeniero en Informática con 11 años de experiencia diseñando, construyendo y manteniendo aplicaciones web full stack escalables. Especializado en React.js, TypeScript, Node.js y .NET/C#, con experiencia práctica avanzada en entornos cloud de AWS. Trayectoria comprobada liderando arquitectura front-end, mentorizando desarrolladores y colaborando con equipos remotos internacionales en inglés y español.",

  "about.bubble": "¿Quién eres tú?",
  "about.caption": "N.º 11 — el autor, en su hábitat natural.",

  "skills.sticker": "El Stack ✦",
  "skills.heading": "Habilidades",
  "skills.note": "el cruce de caminos",
  "skills.also": "También:",
  "skills.list":
    "Angular, Blazor, C#, SQL Server, MongoDB, MySQL, Azure, GCP, Docker, Hasura, Prisma, Python.",

  "experience.sticker": "La Trayectoria ✦",
  "experience.heading": "Trayectoria Profesional",
  "experience.headingA": "Trayectoria",
  "experience.headingB": "Profesional",
  "experience.hintA": "Once años,",
  "experience.hintB": "cinco entradas",
  "experience.educationLabel": "Formación:",
  "experience.education": "Ingeniería en Informática — UNITEC (2010–2015)",
  "experience.languagesLabel": "Idiomas:",
  "experience.languages": "Español (nativo) · Inglés (B2–C1) · Alemán (A1)",

  "projects.sticker": "Trabajo Seleccionado ✦",
  "projects.headingA": "Proyectos",
  "projects.amp": "y",
  "projects.headingB": "Experiencia",
  "projects.hintA": "Toca una tarjeta",
  "projects.hintB": "para ver el resumen",
  "projects.readCase": "Ver Caso",
  "projects.readCaseStudy": "Ver Caso Completo",
  "projects.readCaseAria": "Leer el caso de {title}. Tecnologías: {tags}.",
  "projects.endKicker": "Continuará ✦",
  "projects.endHeading": "Fin",
  "projects.endBody":
    "Ese es el muro. Cada panel esconde un caso completo — o pregúntame.",
  "projects.endCta": "Hablemos",

  "modal.dialog": "Caso de proyecto",
  "modal.dialogFor": "Caso de {title}",
  "modal.projectFallback": "Proyecto",
  "modal.stamp": "Expediente / Trabajo Seleccionado",
  "modal.close": "Cerrar ✕",
  "modal.closeAria": "Cerrar el caso",
  "modal.eyebrow": "{industry} · Caso de Estudio",
  "modal.challenge": "El Reto",
  "modal.built": "Lo Que Construí",
  "modal.outcome": "El Resultado",
  "modal.tech": "Tecnología y Alcance",
  "modal.original": "Abrir el caso original ↗",
  "modal.back": "Volver a los proyectos",
  "modal.loading": "Abriendo el expediente…",
  "modal.error": "No se pudo cargar el expediente. Inténtalo de nuevo.",

  "contact.heading": "Contacto",
  "contact.direct": "// Línea Directa",
  "contact.network": "// Red",
  "contact.kettle": "la tetera está puesta.",
  "contact.ps": "p.s. el correo es la vía más rápida.",
  "contact.form.label": "// Enviar un Mensaje",
  "contact.form.doodle": "bip. di hola.",
  "contact.form.hint": "Leo cada mensaje y respondo en un par de días.",
  "contact.form.name": "Nombre",
  "contact.form.email": "Correo",
  "contact.form.message": "Mensaje",
  "contact.form.send": "Enviar",
  "contact.form.sending": "Enviando…",
  "contact.form.success": "Mensaje enviado. Te respondo en un par de días.",
  "contact.form.error": "No se pudo enviar. Escríbeme directo por correo.",
  "contact.form.rate":
    "Demasiados mensajes desde este navegador. Intenta más tarde o escríbeme directo.",
  "contact.form.invalidName": "Escribe tu nombre (mínimo 2 caracteres).",
  "contact.form.invalidEmail": "Ese correo no parece válido.",
  "contact.form.invalidMessage":
    "El mensaje debe tener entre 10 y 2000 caracteres y como máximo un enlace.",
  "contact.form.subject": "Nuevo mensaje desde tu portafolio",
  "contact.form.fallbackNote":
    "El formulario está descansando — el correo sigue funcionando.",
  "contact.form.fallbackCta": "Escríbeme",

  "laugh.heading": "Chiste del Día",

  "coupon.limited": "Tiempo limitado",
  "coupon.title": "CONSULTA TECH",
  "coupon.session": "SESIÓN DE 30 MIN",
  "coupon.pet": "Acaricia al perro salchicha",
  "coupon.petHint": "Acaríciame ✦",

  "footer.location": "Valencia, VE",
  "footer.volume": "Vol. 1 · Edición 11 Años",
  "footer.page": "Página 01 · 2026",

  "notFound.title": "404 — Página no encontrada | Alexandrei Delgadillo",
  "notFound.description":
    "Esta página nunca llegó a la imprenta. Vuelve a la portada.",
  "notFound.badge": "¡Extra! ¡Extra!",
  "notFound.body": "Esta historia nunca llegó a la imprenta.",
  "notFound.cta": "Volver a la portada ↗",
}

export const ui: Record<Lang, Dictionary> = {
  en,
  es,
}
