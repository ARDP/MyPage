import js from "@eslint/js"
import astro from "eslint-plugin-astro"
import globals from "globals"
import tseslint from "typescript-eslint"

export default tseslint.config(
  {
    ignores: [
      "dist/",
      ".astro/",
      "node_modules/",
      "test-results/",
      "playwright-report/",
      "coverage/",
      ".tmp-*",
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  {
    // Astro frontmatter and <script> blocks are TypeScript.
    files: ["**/*.astro"],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".astro"],
      },
    },
  },
  {
    files: ["**/*.d.ts"],
    rules: { "@typescript-eslint/triple-slash-reference": "off" },
  },
  {
    // The GTM and gtag snippets are inlined verbatim because the tag managers
    // document them that way: they still use `var` and `arguments` on purpose,
    // and rewriting them risks breaking the tracking that runs on the page.
    files: [
      "src/layouts/BaseLayout.astro",
      "**/BaseLayout.astro/*.js",
      "**/BaseLayout.astro/*.ts",
    ],
    rules: {
      "no-var": "off",
      "prefer-rest-params": "off",
    },
  },
)
