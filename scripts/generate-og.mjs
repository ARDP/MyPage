import sharp from "sharp"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FFFDF5"/>
  <rect x="20" y="20" width="1160" height="590" fill="none" stroke="#000" stroke-width="4"/>
  <rect x="30" y="30" width="1140" height="570" fill="none" stroke="#000" stroke-width="1"/>

  <text x="600" y="92" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="700" letter-spacing="8" text-anchor="middle" fill="#000">THE DELGADILLO TIMES</text>
  <line x1="70" y1="118" x2="1130" y2="118" stroke="#000" stroke-width="3"/>
  <line x1="70" y1="126" x2="1130" y2="126" stroke="#000" stroke-width="1"/>

  <text x="600" y="258" font-family="Georgia, 'Times New Roman', serif" font-size="118" font-weight="700" letter-spacing="2" text-anchor="middle" fill="#000">ALEXANDREI</text>
  <text x="600" y="372" font-family="Georgia, 'Times New Roman', serif" font-size="118" font-weight="700" letter-spacing="6" text-anchor="middle" fill="#000">DELGADILLO</text>

  <rect x="245" y="412" width="710" height="54" fill="#222"/>
  <text x="600" y="448" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3" text-anchor="middle" fill="#fff">FULL STACK DEVELOPER  |  REACT · NODE · AWS</text>

  <line x1="70" y1="510" x2="1130" y2="510" stroke="#000" stroke-width="1"/>
  <text x="70" y="552" font-family="Helvetica, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="4" fill="#000">PORTFOLIO · VOL. 1 · 2026</text>
  <text x="1130" y="552" font-family="Helvetica, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="4" text-anchor="end" fill="#000">VALENCIA, VE</text>
  <text x="600" y="585" font-family="Georgia, 'Times New Roman', serif" font-size="16" font-style="italic" letter-spacing="2" text-anchor="middle" fill="#444">APPROVED BY THE DACHSHUND DESK</text>
</svg>
`

await sharp(Buffer.from(ogSvg))
  .png()
  .toFile(path.join(root, "public/og-image.png"))

await sharp(path.join(root, "public/favicon.svg"))
  .resize(180, 180, { fit: "contain", background: "#FFFDF5" })
  .png()
  .toFile(path.join(root, "public/apple-touch-icon.png"))

console.log("Generated public/og-image.png and public/apple-touch-icon.png")
