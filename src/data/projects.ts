export type ProjectVariant =
  | "headline"
  | "compact"
  | "tall"
  | "feature"
  | "strip"

export interface CaseStudy {
  industry: string
  tagline: string
  challenge: string
  solution: string[]
  outcome: string[]
  stat?: { value: string; label: string }
}

export interface Project {
  slug?: string
  title: string
  description: string
  /** Omit for internal / client work without a public case study. */
  href?: string
  cta: string
  accent: string
  bgColor: string
  span: string
  variant: ProjectVariant
  tags: string[]
  caseStudy?: CaseStudy
}

/**
 * Single source of truth for every project.
 * Both the mobile and desktop grids are rendered from this list.
 */
export const projects: Project[] = [
  {
    slug: "daka",
    title: "Daka",
    description:
      "Leading a refactor of the Medusa.js core to standardize API consumption, re-engineering the location hierarchy to parish-level granularity through custom ETL pipelines, and resolving 2,300+ linter and architectural issues across Next.js and NestJS codebases.",
    cta: "View Case",
    accent: "#c81e1e",
    bgColor: "#fdeaea",
    span: "md:col-span-4",
    variant: "feature",
    tags: [
      "NestJS",
      "Next.js",
      "TypeScript",
      "Medusa.js",
      "Microservices",
      "Node.js",
      "Kotlin",
    ],
    caseStudy: {
      industry: "E-commerce",
      tagline: "Modern commerce with parish-level precision.",
      challenge:
        "Daka's storefront ran on a customized Medusa.js core with inconsistent API consumption across cart and order flows, mounting architectural debt across two frameworks. Delivery zones were modeled at city level, which was too coarse for accurate last-mile logistics, and the codebase carried thousands of small inconsistencies that slowed every release.",
      solution: [
        "Led a refactor of the Medusa.js core to standardize API consumption and stabilize cart and order flows.",
        "Resolved 2,300+ linter and architectural issues across the Next.js and NestJS codebases, reducing technical debt and improving maintainability.",
        "Re-engineered the location hierarchy with parish-level granularity, replacing the city-based model through custom ETL pipelines.",
        "Worked across TypeScript, Node.js, Kotlin, and microservices to keep the platform consistent end to end.",
      ],
      outcome: [
        "More reliable transactional integrity across cart and checkout flows.",
        "A measurably cleaner codebase with significantly lower technical debt.",
        "Precise delivery-zone mapping that supports better last-mile logistics.",
        "A standardized API layer that makes future features easier to ship.",
      ],
      stat: { value: "2,300+", label: "linter & architecture issues resolved" },
    },
  },
  {
    slug: "hellofund",
    title: "HelloFund",
    description:
      "Led migration to React/Next.js, integrating Salesforce and Stripe. Built a high-security donation pipeline, optimized transaction workflows, reduced platform downtime, and mentored junior developers to improve front-end quality.",
    href: "https://www.capicua.com/work/hellofund",
    cta: "View Case",
    accent: "#0f766e",
    bgColor: "#e6f6f3",
    span: "md:col-span-3",
    variant: "headline",
    tags: ["Next.js", "React", "GraphQL", "Stripe", "Salesforce"],
    caseStudy: {
      industry: "Finance",
      tagline: "People-first, intelligent fundraising.",
      challenge:
        "HelloFund's original codebase was capping the platform's potential. An incremental upgrade would only produce incremental results, and growing technical debt meant waiting would cost more. The platform needed a rebuild, not a patch.",
      solution: [
        "Rebuilt the core platform on JavaScript, Next.js, and GraphQL for a cleaner, scalable foundation.",
        "Redesigned the full UX across campaign creation, management, and donor engagement.",
        "Integrated Stripe and Salesforce to support secure payments and CRM workflows.",
        "Architected the codebase for easier upgrades and faster future iterations after launch.",
      ],
      outcome: [
        "Full event fundraising suite: auctions, raffles, mobile bidding, and ticketing.",
        "Cleaner architecture enabling faster, more reliable releases.",
        "A solid foundation for non-profits running high-goal campaigns.",
      ],
      stat: { value: "92%", label: "fee goal coverage rate" },
    },
  },
  {
    slug: "power-pickleball",
    title: "Power Pickleball",
    description:
      "Architected tournament management tools and community profiles. Improved scheduling, engagement, and streamlined league operations.",
    href: "https://www.capicua.com/work/power-pickleball",
    cta: "View Case",
    accent: "#008080",
    bgColor: "#c9f2ec",
    span: "md:col-span-1",
    variant: "compact",
    tags: ["Multi-role UX", "Leagues", "Tournaments", "Payments", "Community"],
    caseStudy: {
      industry: "Sports",
      tagline: "The upgraded Power Pickleball app.",
      challenge:
        "Pickleball was growing fast, but organizers were stuck with generic sports tools that did not fit the sport. Players, organizers, and clubs each needed different permissions, and the platform had to handle fees, private leagues, and fair result verification.",
      solution: [
        "Built a multi-profile platform with distinct views and permissions for players, organizers, and club admins.",
        "Enabled league and tournament creation with open or invite-only privacy controls.",
        "Added fee-based tournament participation and monetization support.",
        "Implemented dual-approval result verification from both teams' organizers.",
        "Added a community forum and content posting for organizers.",
      ],
      outcome: [
        "A purpose-built platform serving players, organizers, and clubs.",
        "Transparent result verification that builds competitive trust.",
        "Flexible league privacy and monetization options.",
        "Scalable architecture ready to grow with the sport.",
      ],
    },
  },
  {
    slug: "stacksource",
    title: "StackSource",
    description:
      "Modernized real estate SaaS with TypeScript and modular React. Migrated to Google Cloud, improving performance and maintainability.",
    href: "https://www.capicua.com/work/stacksource",
    cta: "View Case",
    accent: "#0069d1",
    bgColor: "#e6eef9",
    span: "md:col-span-1",
    variant: "tall",
    tags: ["React", "Node.js", "TypeScript", "GCP", "GitHub"],
    caseStudy: {
      industry: "Real Estate",
      tagline: "Tech-driven commercial real estate.",
      challenge:
        "StackSource had a working Node and React platform, but it had grown complex and was still an internal broker tool. Turning it into a multi-tenant SaaS marketplace meant scaling users and improving maintainability without losing institutional knowledge or user trust, all without TypeScript.",
      solution: [
        "Audited the existing Node and React codebase and mapped a modernization strategy.",
        "Migrated the codebase to TypeScript for safer, more maintainable code.",
        "Set up Google Cloud Platform and GitHub as the foundation for SaaS growth.",
        "Evolved the architecture toward a market-facing SaaS while preserving the core matching product.",
      ],
      outcome: [
        "Improved code quality and developer experience.",
        "A scalable GCP foundation for a growing broker and lender base.",
        "Preserved matching functionality and user trust.",
        "A clear technical roadmap from internal tool to commercial SaaS.",
      ],
    },
  },
  {
    slug: "wurrlyedu",
    title: "WurrlyEdu",
    description:
      "Integrated an LMS for music education and scaled architecture for a surge in active students. Optimized backend processes, reduced latency, improved UX, and enhanced front-end React/TypeScript interfaces.",
    href: "https://www.capicua.com/work/wurrlyedu",
    cta: "View Case",
    accent: "#a16207",
    bgColor: "#fff4cc",
    span: "md:col-span-3",
    variant: "feature",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "Hasura",
      "PostgreSQL",
      "AWS",
      "Docker",
    ],
    caseStudy: {
      industry: "Education",
      tagline: "The education technology platform to learn with music.",
      challenge:
        "Wurrly needed to become a product schools could actually buy and trust. That meant COPPA compliance, district procurement standards, reliable classroom performance, and interfaces that worked for both six-year-olds and seventeen-year-olds preparing audition recordings.",
      solution: [
        "Ran UX research and designed separate, role-based interfaces for students and teachers.",
        "Built audio recording, playback, and performance tracking for in-person and remote classes.",
        "Developed the full stack with TypeScript, React, Node, GraphQL, and Hasura.",
        "Deployed to AWS with S3-hosted front ends, PostgreSQL, Docker, and separate dev, stage, and production databases.",
        "Architected the platform around COPPA and school-district privacy requirements.",
      ],
      outcome: [
        "Adopted by K-12 school districts for classroom music instruction.",
        "Supports both in-person and remote learning environments.",
        "A privacy-compliant, district-ready deployment.",
        "Scalable architecture for district-wide rollout.",
      ],
    },
  },
  {
    title: "MetaReport",
    description:
      "Delivered real-time dashboards with Next.js, GraphQL, and Recharts. Supervised a junior developer and enabled actionable insights.",
    href: "https://metareport.io",
    cta: "View Project",
    accent: "#111111",
    bgColor: "#f9f9f9",
    span: "md:col-span-4",
    variant: "strip",
    tags: ["Next.js", "GraphQL", "Recharts"],
  },
  {
    title: "Tipxy",
    description:
      "Built the Flavor Finder front end with React/TypeScript and AWS Lambda for serverless data handling, improving performance and scalability.",
    href: "https://tipxy.com/pages/flavor-finder",
    cta: "View Project",
    accent: "#c2410c",
    bgColor: "#fde6e1",
    span: "md:col-span-3",
    variant: "headline",
    tags: ["React", "TypeScript", "AWS Lambda"],
  },
  {
    title: "Swell",
    description:
      "Integrated HubSpot, Algolia, ShipStation, and Yotpo into the e-commerce platform. Streamlined workflows and improved customer experience.",
    href: "https://swell.is",
    cta: "View Project",
    accent: "#4f46e5",
    bgColor: "#ebe7ff",
    span: "md:col-span-1",
    variant: "compact",
    tags: ["HubSpot", "Algolia", "ShipStation", "Yotpo"],
  },
]
