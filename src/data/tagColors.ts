export interface TagColor {
  bg: string
  fg: string
}

/**
 * Brand colors for technology metadata.
 * The page renders quiet paper tags so one accent carries the hierarchy; this
 * map stays as the canonical palette for exports and contrast checks.
 */
export const TAG_COLORS: Record<string, TagColor> = {
  // Skills palette
  React: { bg: "#61DAFB", fg: "#000000" },
  "Node.js": { bg: "#339933", fg: "#000000" },
  GraphQL: { bg: "#E10098", fg: "#000000" },
  TypeScript: { bg: "#3178C6", fg: "#FFFFFF" },
  AWS: { bg: "#FF9900", fg: "#000000" },
  Tailwind: { bg: "#38BDF8", fg: "#000000" },
  "SQL Server": { bg: "#000000", fg: "#FFFFFF" },
  ".NET Core": { bg: "#512BD4", fg: "#FFFFFF" },
  NestJS: { bg: "#E0234E", fg: "#FFFFFF" },
  Kotlin: { bg: "#7F52FF", fg: "#FFFFFF" },

  // Additional project technologies
  "Next.js": { bg: "#000000", fg: "#FFFFFF" },
  Stripe: { bg: "#635BFF", fg: "#FFFFFF" },
  Salesforce: { bg: "#00A1E0", fg: "#000000" },
  GCP: { bg: "#4285F4", fg: "#000000" },
  GitHub: { bg: "#24292F", fg: "#FFFFFF" },
  Hasura: { bg: "#1EB4D4", fg: "#000000" },
  PostgreSQL: { bg: "#4169E1", fg: "#FFFFFF" },
  Docker: { bg: "#2496ED", fg: "#000000" },
  Recharts: { bg: "#22B5BF", fg: "#000000" },
  "AWS Lambda": { bg: "#FF9900", fg: "#000000" },
  HubSpot: { bg: "#FF7A59", fg: "#000000" },
  Algolia: { bg: "#003DFF", fg: "#FFFFFF" },
  ShipStation: { bg: "#0057B8", fg: "#FFFFFF" },
  Yotpo: { bg: "#24265D", fg: "#FFFFFF" },
  "Medusa.js": { bg: "#7B61FF", fg: "#000000" },
  Microservices: { bg: "#334155", fg: "#FFFFFF" },
  Shopify: { bg: "#95BF47", fg: "#000000" },

  // Web3 platform work
  MetaMask: { bg: "#F6851B", fg: "#000000" },
  "Factory Pattern": { bg: "#7C3AED", fg: "#FFFFFF" },
  Web3: { bg: "#0EA5E9", fg: "#000000" },
  "Team Lead": { bg: "#0F766E", fg: "#FFFFFF" },

  // Scope labels reuse the Power Pickleball accent
  "Multi-role UX": { bg: "#008080", fg: "#FFFFFF" },
  Leagues: { bg: "#008080", fg: "#FFFFFF" },
  Tournaments: { bg: "#008080", fg: "#FFFFFF" },
  Payments: { bg: "#008080", fg: "#FFFFFF" },
  Community: { bg: "#008080", fg: "#FFFFFF" },
}

export const DEFAULT_TAG_COLOR: TagColor = { bg: "#111111", fg: "#FFFFFF" }

export const getTagColor = (tag: string): TagColor =>
  TAG_COLORS[tag] ?? DEFAULT_TAG_COLOR
