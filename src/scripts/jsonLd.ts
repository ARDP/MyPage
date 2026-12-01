/**
 * Serialize structured data for a `<script type="application/ld+json">` tag.
 *
 * `JSON.stringify` does not escape `<`, `>`, `&`, U+2028, or U+2029. If any
 * string in the object contained `</script>`, it could close the tag and inject
 * markup. Escaping those characters as JSON unicode escapes keeps the value
 * valid JSON while making a tag breakout impossible.
 */
export function serializeJsonLd(value: unknown): string {
  const json = JSON.stringify(value)

  if (json === undefined) return "null"

  return json
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029")
}
