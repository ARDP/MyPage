import { describe, expect, it } from "vitest"
import { serializeJsonLd } from "../../src/scripts/jsonLd"

describe("serializeJsonLd", () => {
  it("round-trips a normal object", () => {
    const value = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Alexandrei Delgadillo",
      knowsAbout: ["React", "TypeScript"],
    }

    expect(JSON.parse(serializeJsonLd(value))).toEqual(value)
  })

  it("cannot break out of a script tag", () => {
    const output = serializeJsonLd({
      name: '</script><script>alert("xss")</script>',
    })

    expect(output).not.toContain("</script>")
    expect(output).not.toContain("<script>")
    expect(output).toContain("\\u003c")
    expect(JSON.parse(output)).toEqual({
      name: '</script><script>alert("xss")</script>',
    })
  })

  it("escapes HTML-sensitive and line-separator characters", () => {
    const output = serializeJsonLd({
      text: "a < b > c & d \u2028 e \u2029 f",
    })

    expect(output).not.toMatch(/[<>&\u2028\u2029]/)
    expect(JSON.parse(output)).toEqual({
      text: "a < b > c & d \u2028 e \u2029 f",
    })
  })

  it("serializes undefined as null instead of failing", () => {
    expect(serializeJsonLd(undefined)).toBe("null")
  })
})
