import type { Lang } from "../i18n/ui"

export interface Role {
  company: string
  title: string
  period: string
  summary: string
  /** Brand color kept in the data model for exports and parity checks. */
  accent: string
  tags: string[]
}

/**
 * Career ledger copy, one list per edition. Company names stay untranslated;
 * months use the same three-letter abbreviations in both languages.
 */
const en: Role[] = [
  {
    company: "Daka",
    title: "Senior Full Stack Developer (E-commerce)",
    period: "Mar 2026 — Present",
    summary:
      "Leading a Medusa.js core refactor, standardizing API consumption for cart and order flows, and rebuilding the location hierarchy at parish level through custom ETL pipelines.",
    accent: "#c81e1e",
    tags: ["NestJS", "Next.js", "TypeScript", "Medusa.js", "Node.js", "Kotlin"],
  },
  {
    company: "Capicua",
    title: "Senior Full Stack Developer",
    period: "Mar 2021 — Jun 2025",
    summary:
      "Delivered e-commerce, real estate, education, and sports platforms with React, Next.js, Node.js, and TypeScript. Mentored developers and worked directly with international clients.",
    accent: "#0f766e",
    tags: ["React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    company: "Freelancer",
    title: "Full Stack Developer",
    period: "Feb 2018 — Mar 2021",
    summary:
      "Built event management and POS/accounting web applications for small and mid-sized businesses with Angular, Node.js, .NET Core, and Azure.",
    accent: "#a16207",
    tags: ["Angular", "Node.js", ".NET Core", "Azure"],
  },
  {
    company: "OnetelKDK",
    title: "Software Developer",
    period: "Mar 2016 — Feb 2018",
    summary:
      "Optimized database queries and cut reporting time by 60%. Designed reports and custom modules for more than 50 local government entities.",
    accent: "#0069d1",
    tags: [".NET", "SQL Server"],
  },
  {
    company: "Indexa IT Solutions",
    title: "Web Developer",
    period: "Mar 2015 — Mar 2016",
    summary:
      "Developed and maintained web applications for public-sector and enterprise clients using .NET and SQL Server.",
    accent: "#4f46e5",
    tags: [".NET", "SQL Server"],
  },
]

const es: Role[] = [
  {
    company: "Daka",
    title: "Desarrollador Full Stack Senior (E-commerce)",
    period: "Mar 2026 — Actualidad",
    summary:
      "Liderando la refactorización del núcleo de Medusa.js, estandarizando el consumo de APIs para los flujos de carrito y pedidos, y reconstruyendo la jerarquía de ubicaciones a nivel de parroquia mediante pipelines ETL personalizados.",
    accent: "#c81e1e",
    tags: ["NestJS", "Next.js", "TypeScript", "Medusa.js", "Node.js", "Kotlin"],
  },
  {
    company: "Capicua",
    title: "Desarrollador Full Stack Senior",
    period: "Mar 2021 — Jun 2025",
    summary:
      "Desarrollé plataformas de e-commerce, inmobiliaria, educación y deportes con React, Next.js, Node.js y TypeScript. Mentoré a desarrolladores y trabajé directamente con clientes internacionales.",
    accent: "#0f766e",
    tags: ["React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    company: "Freelancer",
    title: "Desarrollador Full Stack",
    period: "Feb 2018 — Mar 2021",
    summary:
      "Construí aplicaciones web de gestión de eventos y de punto de venta/contabilidad para pequeñas y medianas empresas con Angular, Node.js, .NET Core y Azure.",
    accent: "#a16207",
    tags: ["Angular", "Node.js", ".NET Core", "Azure"],
  },
  {
    company: "OnetelKDK",
    title: "Desarrollador de Software",
    period: "Mar 2016 — Feb 2018",
    summary:
      "Optimicé consultas de base de datos y reduje el tiempo de generación de reportes en un 60%. Diseñé reportes y módulos personalizados para más de 50 entidades de gobierno local.",
    accent: "#0069d1",
    tags: [".NET", "SQL Server"],
  },
  {
    company: "Indexa IT Solutions",
    title: "Desarrollador Web",
    period: "Mar 2015 — Mar 2016",
    summary:
      "Desarrollé y mantuve aplicaciones web para clientes del sector público y empresarial con .NET y SQL Server.",
    accent: "#4f46e5",
    tags: [".NET", "SQL Server"],
  },
]

export const experienceRoles: Record<Lang, Role[]> = { en, es }
