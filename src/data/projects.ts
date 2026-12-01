export type ProjectVariant =
  "headline" | "compact" | "tall" | "feature" | "strip"

export interface CaseStudy {
  industry: string
  tagline: string
  challenge: string
  solution: string[]
  outcome: string[]
  stat?: { value: string; label: string }
  /** Overrides the case-file link label when the link is a live product. */
  linkLabel?: string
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
      "2,300+ architectural issues cleared from a live Medusa.js storefront, and delivery zones rebuilt to parish level.",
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
      "Rebuilt a codebase that was capping growth into a full event-fundraising suite — auctions, raffles, mobile bidding and ticketing — and mentored the front-end team through it.",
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
      "Purpose-built league platform for players, organizers and clubs: invite-only leagues, fees and dual-approved results.",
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
      "Broker-only tool moved to TypeScript and Google Cloud, opening the path from internal app to multi-tenant SaaS.",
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
      "COPPA-compliant music LMS adopted by K-12 districts, built for six-year-olds and audition prep alike.",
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
    slug: "metareport",
    title: "MetaReport",
    description:
      "Led the front end of a Web3 information hub — NFT mint feeds, collection rankings and wallet-native access on top of fragmented market APIs.",
    href: "https://metareport.io",
    cta: "View Project",
    accent: "#7c3aed",
    bgColor: "#eee9ff",
    span: "md:col-span-4",
    variant: "strip",
    tags: [
      "Next.js",
      "GraphQL",
      "MetaMask",
      "Factory Pattern",
      "Web3",
      "Team Lead",
    ],
    caseStudy: {
      industry: "Web3",
      tagline: "One hub for NFT data, news and the people behind the tokens.",
      challenge:
        "NFT information was scattered across marketplaces, indexers and analytics providers, and no single API covered mint activity, collection rankings, floor prices and metadata with the same accuracy. Each provider shipped its own schema, rate limits and gaps, while the product needed live mint feeds, trend tables and MetaMask wallet access in one fast dashboard. Without a shared data layer, every new widget would have meant another bespoke integration.",
      solution: [
        "Led the front-end team for the platform: set the component architecture, reviewed delivery and kept every dashboard surface consistent as the product grew.",
        "Integrated MetaMask so visitors could connect a wallet, read account state and move through the hub with wallet-native identity.",
        "Applied a factory pattern to the data layer, normalizing each marketplace and analytics API behind one provider interface so views never depended on a single vendor.",
        "Audited the available NFT data APIs, mapped what each one actually covered and added fallbacks for missing mint events, collection stats and metadata.",
        "Built the dashboard views — Now Minting, Fresh Mints, Top Projects and Trending Collections — with ranking, volume, floor price and creator data.",
        "Implemented the Next.js and GraphQL front end with cached queries, loading skeletons and responsive layouts built for dense data.",
      ],
      outcome: [
        "A single, resilient data layer over several imperfect third-party APIs.",
        "The front-end team could ship new widgets against a stable contract instead of re-integrating a provider each time.",
        "Wallet-native access through MetaMask, with one consistent identity across the hub.",
        "A dashboard that turns scattered NFT activity into a readable daily overview.",
        "A foundation designed to extend from NFTs into the wider Web3 ecosystem.",
      ],
      stat: {
        value: "Front End",
        label: "team led from architecture to delivery",
      },
      linkLabel: "Visit MetaReport ↗",
    },
  },
  {
    slug: "tipxy",
    title: "Tipxy",
    description:
      "A 16-dimension Flavor Finder that turns taste preferences into bottle matches, built in React/TypeScript on AWS Lambda.",
    href: "https://tipxy.com/pages/flavor-finder",
    cta: "View Project",
    accent: "#c2410c",
    bgColor: "#fde6e1",
    span: "md:col-span-3",
    variant: "headline",
    tags: ["React", "TypeScript", "AWS Lambda", "Shopify"],
    caseStudy: {
      industry: "E-commerce",
      tagline: "A guided taste test for a spirits and wine catalog.",
      challenge:
        "Tipxy's shelves hold hundreds of wines and spirits, but a shopper who knows the flavor they want still has to translate that into a category, a brand, and a bottle. Generic catalog filters do not capture taste, and building a bespoke tool directly into the Shopify theme risked slowing the storefront and tying product logic to the page builder.",
      solution: [
        "Built the Flavor Finder front end in React and TypeScript as a standalone app embedded in the Shopify storefront.",
        "Designed a guided flow that starts with a category, then lets shoppers tune 16 flavor dimensions such as sweet, smoke, spice, citrus, floral, fruit, herbal, and wood.",
        "Connected the interface to AWS Lambda so product matching runs serverless, independently of the storefront theme.",
        "Added tailored product results with price sorting and out-of-stock states so recommendations stay usable as inventory moves.",
        "Kept the front end decoupled from Shopify so the experience can be iterated and redeployed on its own.",
      ],
      outcome: [
        "A fast, guided path from a flavor preference to a matching bottle.",
        "Serverless data handling that scales with traffic without adding weight to the storefront.",
        "A discovery experience that works across the full wine and spirits catalog.",
        "A standalone front end the team can evolve without touching the shop theme.",
      ],
      stat: { value: "16", label: "flavor dimensions shoppers can tune" },
      linkLabel: "See it live ↗",
    },
  },
  {
    slug: "swell",
    title: "Swell",
    description:
      "HubSpot, Algolia, ShipStation and Yotpo wired into one commerce workflow.",
    href: "https://swell.is",
    cta: "View Project",
    accent: "#4f46e5",
    bgColor: "#ebe7ff",
    span: "md:col-span-1",
    variant: "compact",
    tags: ["HubSpot", "Algolia", "ShipStation", "Yotpo"],
    caseStudy: {
      industry: "E-commerce",
      tagline: "Four systems, one commerce workflow.",
      challenge:
        "Swell gives merchants catalog, subscriptions, checkout, and fulfillment in one platform, but the marketing, search, shipping, and reviews tools that make a storefront competitive live outside it. Every integration brings its own data model, sync rules, and failure modes, and one missed event can mean a shipment without tracking, a review request that never sends, or a product shoppers cannot find.",
      solution: [
        "Integrated HubSpot so customer and order activity feeds CRM and marketing workflows.",
        "Wired Algolia into the storefront for fast, relevance-tuned product search and discovery.",
        "Connected ShipStation so orders become shipments with carrier labels, tracking, and fulfillment updates.",
        "Added Yotpo so reviews and customer content sync back to the storefront.",
        "Mapped catalog, customer, and order data across each service so changes stay consistent across the stack.",
      ],
      outcome: [
        "One connected workflow across marketing, search, shipping, and reviews.",
        "Less manual work and fewer gaps between the storefront and the systems behind it.",
        "Faster product discovery through Algolia-powered search.",
        "A repeatable integration pattern for adding future services to the platform.",
      ],
      stat: { value: "4", label: "platforms unified into one workflow" },
    },
  },
]
