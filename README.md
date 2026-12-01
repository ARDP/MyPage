# Alexandrei Delgadillo — Portfolio

A single-page portfolio built with a newspaper / classifieds aesthetic. Static, fast, and dependency-light.

**Live:** [my-page-black-psi.vercel.app](https://my-page-black-psi.vercel.app)

## Stack

- [Astro](https://astro.build) 6 (static output)
- [Tailwind CSS](https://tailwindcss.com) 4 via the Vite plugin
- Self-hosted Roboto & Roboto Slab fonts (`@fontsource`)
- `astro:assets` for optimized, responsive images
- `@astrojs/sitemap`, canonical URLs, Open Graph/Twitter metadata, JSON-LD
- Google Analytics 4 (`gtag.js`) for page views and engagement events

## Commands

| Command            | Action                                         |
| :----------------- | :--------------------------------------------- |
| `npm install`      | Install dependencies                           |
| `npm run dev`      | Start the dev server at `localhost:4321`       |
| `npm run build`    | Build the production site to `./dist/`         |
| `npm run preview`  | Preview the production build locally           |
| `npm run check`    | Run Astro + TypeScript diagnostics             |
| `npm test`         | Run the Vitest data tests                      |
| `npm run test:e2e` | Run the Playwright browser tests               |
| `npm run test:all` | Run unit and end-to-end tests                  |
| `npm run og:image` | Regenerate the Open Graph image and touch icon |

Requires Node **22.12+**.

### Testing

```sh
npm test            # Vitest: data, WCAG contrast, form guards, headers, JSON-LD
npm run test:e2e    # Playwright: theme, modal, analytics, responsive, SEO, a11y, form abuse
```

The first local E2E run needs Chromium:

```sh
npx playwright install chromium
```

Playwright builds the site and serves it on port `4399` automatically. CI runs the type-check, unit tests, build, and E2E suite on every push and pull request.

## Project structure

```text
src/
├── assets/                  # Optimized images (dogs, paw stamp)
├── components/
│   ├── AboutSection/        # Bio + skill badges
│   ├── FooterSection/       # Contact, daily laugh, coupon, colophon
│   ├── HeroSection/         # Masthead, hire note, mascot
│   ├── MobileProjectCard/   # Small-screen project card
│   ├── ProjectSection/      # Desktop grid + case-study modal
│   └── ThemeToggle/         # Day / night / auto edition switch
├── data/projects.ts         # Single source of truth for projects
├── layouts/BaseLayout.astro # Metadata, fonts, page shell
├── pages/
│   ├── 404.astro
│   ├── index.astro
│   └── robots.txt.ts        # Generated at build time
├── scripts/analytics.ts     # Dwell time, scroll depth, modal + CTA events
├── scripts/contactForm.ts   # Contact form validation, sanitization, spam guards
├── scripts/jsonLd.ts        # Safe JSON-LD serialization for the <script> tag
└── styles/global.css        # Tailwind entry + design tokens

tests/
├── unit/                    # Project data + tag contrast (Vitest)
└── e2e/                     # Theme, modal, analytics, responsive, SEO, a11y (Playwright)
```

To add or edit a project, update `src/data/projects.ts` — both the mobile and desktop layouts render from it. A project with a `slug` and `caseStudy` opens the accessible case-study modal; the rest link straight to the live project.

## Analytics

The site supports both [Google Tag Manager](https://tagmanager.google.com) and a direct [GA4](https://analytics.google.com) install. GTM is preferred. Configure one of these build variables:

```sh
# .env (local) and Vercel → Project → Settings → Environment Variables
PUBLIC_GTM_ID=GTM-MMXC8H2T
# Optional direct GA4 fallback; leave empty when using GTM
PUBLIC_GA_MEASUREMENT_ID=
```

When `PUBLIC_GTM_ID` is set, the container loads and events are pushed to `dataLayer` as `{ event: "modal_open", project: "daka" }`. When it is empty, `PUBLIC_GA_MEASUREMENT_ID` loads `gtag.js` directly and events are sent with `gtag("event", ...)`. If neither is set, the site builds normally and sends nothing. The IDs are inlined at build time, so redeploy after changing them.

### GTM setup

Inside the GTM container:

1. Add a **Google tag / GA4 configuration** tag with your `G-...` measurement ID, triggered on **All Pages**.
2. Create **Data Layer Variables** for `section`, `project`, `channel`, `theme`, `percent`, and `seconds`.
3. Add one **GA4 Event** tag with Event Name `{{Event}}` and those parameters, triggered by a **Custom Event** whose name matches `^(section_dwell|top_section|scroll_depth|modal_open|modal_close|modal_read_complete|project_open|contact_click|contact_submit|theme_change)$`.
4. Use **Preview** to verify the events, then publish.

`src/scripts/analytics.ts` records:

| Event                 | Properties           | Answers                                           |
| :-------------------- | :------------------- | :------------------------------------------------ |
| `section_dwell`       | `section`, `seconds` | How long each section held the viewport           |
| `top_section`         | `section`            | Where a visitor spent the most time               |
| `scroll_depth`        | `percent`            | Whether visitors reach 25 / 50 / 75 / 100%        |
| `modal_open`          | `project`            | Which case study was opened                       |
| `modal_close`         | `project`, `seconds` | How long the case study was read                  |
| `modal_read_complete` | `project`            | Who scrolled to the end of a case file            |
| `project_open`        | `project`            | Which live project links get clicked              |
| `contact_click`       | `channel`            | Email, LinkedIn, GitHub, or the "Contact Me" note |
| `contact_submit`      | `channel`            | A form message the endpoint actually accepted     |
| `theme_change`        | `theme`              | Day vs. night edition preference                  |

Dwell time is attributed to the `[data-analytics-section]` element that fills most of the viewport. Tracking pauses while the tab is hidden or the case modal is open. On page leave, each section sends its final `section_dwell` and the visit sends one `top_section`.

To track another element, add `data-track` plus any `data-track-*` properties:

```html
<a href="mailto:..." data-track="contact_click" data-track-channel="email"></a>
```

To add a new dwell section, add `data-analytics-section="name"` to its wrapper.

Events appear in **GA4 → Reports → Engagement → Events** (and in real time). To break reports down by `section`, `project`, `channel`, `theme`, `percent`, or `seconds`, register those parameters as **event-scoped custom dimensions** under GA4 → Admin → Custom definitions. Mark important events as conversions if you want them in advertising reports. For local verification, `npm run dev` logs each event to the console and `window.dataLayer` holds the queued payloads.

> **Privacy note:** GA4 sets first-party cookies (`_ga`, `_ga_*`). If you serve visitors in the EU/UK, add a consent banner and load GTM/GA only after opt-in (for example with Google Consent Mode). The current integration loads the container immediately once an ID is configured.

## Contact form

The footer renders a name / email / message strip below the three panels and keeps the direct email link in the Contact panel as the fallback. Submissions are delivered by [Web3Forms](https://web3forms.com), which means no server code and no API secret in the build.

1. Create a **free Web3Forms access key** for `alexandreirdp@gmail.com` and verify the inbox.
2. In the Web3Forms dashboard, open the key settings and add `my-page-black-psi.vercel.app` (plus `localhost` while developing) to the **allowed domains**. This is what stops other sites from posting through your key.
3. Set the build variable locally and on Vercel:

   ```sh
   PUBLIC_WEB3FORMS_KEY=your-access-key
   ```

4. Redeploy. Without a key the form is omitted and only the email link renders, so an unconfigured deploy never shows a broken form.

`src/scripts/contactForm.ts` holds the checks, covered by `tests/unit/contactForm.test.ts`:

| Layer                                                               | What it stops                                      | Bypassable? |
| :------------------------------------------------------------------ | :------------------------------------------------- | :---------- |
| Off-screen `botcheck` honeypot                                      | Form-filling bots (silently dropped, fake success) | Yes         |
| 3-second fill-time floor                                            | Instant scripted posts                             | Yes         |
| Text sanitization (unicode, control chars, zero-width, line breaks) | Header injection, hidden links, binary junk        | Yes         |
| Markup / script / `data:` URL rejection                             | HTML, `<script>`, event handlers, executable URLs  | Yes         |
| Upload rejection (no file input, no `File`, no base64/data blobs)   | Image and file payloads pasted into the message    | Yes         |
| Field + link validation (2–80 name, 10–2000 message, max 1 link)    | Empty, malformed, and link-spam messages           | Yes         |
| 10-second cooldown between sends                                    | Holding Enter / double-clicking the button         | Yes         |
| One-hour cap of 3 sends per browser (`localStorage` + memory)       | Accidental double submits, casual abuse            | Yes         |
| Web3Forms spam filter + domain allowlist                            | Spam from other origins and known junk             | Server-side |
| Gmail spam filtering                                                | Whatever still arrives                             | Server-side |

The client checks are convenience and quota protection, **not** a security boundary: all of them can be skipped by posting to the endpoint directly. The form is text-only on purpose — it never renders submitted text as HTML and never accepts files. Add an [hCaptcha or reCAPTCHA](https://docs.web3forms.com/) checkbox inside the form if junk still gets through; keep the honeypot and timing checks either way.

`npm audit --omit=dev --audit-level=high` runs in CI and gates anything that ships to visitors. Remaining advisories in build-only packages (Astro, sharp, esbuild) are reported but not shipped: the site is a static export with no server image endpoint. The upgrade path is Astro 7, which requires Node **22.23.4+**.

**DDoS:** the page itself is static on Vercel's edge, so a traffic flood costs you nothing beyond normal CDN usage and never reaches your origin. Form abuse hits `api.web3forms.com`, not your site; if their endpoint is unavailable, the form shows the error state pointing at the email link. There is no server for an attacker to exhaust, which is the main reason to stay on a form service rather than add a Vercel function for this.

## Security

- **Headers:** `vercel.json` sends a restrictive Content Security Policy, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, a referrer policy, a permissions policy, HSTS, and cross-origin opener/resource headers. The CSP allows scripts, connections, and frames only from this site, Google Tag Manager / GA4, and the Web3Forms endpoint.
- **No dynamic HTML:** page content is rendered by Astro, which escapes values by default. The one `set:html` for JSON-LD goes through `src/scripts/jsonLd.ts`, which escapes `<`, `>`, `&`, U+2028, and U+2029 so structured data cannot close its `<script>` tag. The other `set:html` is a fixed, build-time SVG motif.
- **No admin surface:** there is no `/admin` route, login, dashboard, or privileged action. The word "admin" appears only in project copy ("club admins") and in the GA4 setup note in this README.
- **No secrets in the repo:** `.env` is ignored; `.env.example` contains only public build-time IDs and empty placeholders. The Web3Forms key is public by design and restricted by domain on their side.
- **Dependency gate:** CI runs `npm audit --omit=dev --audit-level=high`. Only the production tree is gated because Astro, sharp, and esbuild run at build time; none of their advisories affect the static output visitors receive.

## Notes

- The "Daily Laugh" is fetched at build time with a 3-second timeout and a local fallback, so an unavailable joke API can never break the build. Because the site is static, a joke is chosen per deployment.
- The day/night edition is stored in `localStorage` (`light`, `dark`, or `system`) and applied before first paint to avoid a flash.
- The canonical URL lives in `astro.config.mjs`. Change `SITE_URL` if the production domain changes.
- Deployments are handled by Vercel from the `main` branch. CI runs `npm run check` and `npm run build` on every push and pull request.

## License

Code is MIT licensed. Personal copy and images remain © Alexandrei Delgadillo.
