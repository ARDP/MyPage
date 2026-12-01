import { test, expect } from "@playwright/test"

type ContrastFailure = {
  text: string
  ratio: number
  color: string
  background: string
}

const collectContrastFailures = (): ContrastFailure[] => {
  const parse = (value: string): [number, number, number, number] => {
    const srgb = value.match(
      /color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/,
    )
    if (srgb) {
      return [
        Number(srgb[1]) * 255,
        Number(srgb[2]) * 255,
        Number(srgb[3]) * 255,
        srgb[4] ? Number(srgb[4]) : 1,
      ]
    }

    const rgb = value.match(/rgba?\(([^)]+)\)/)
    if (!rgb) return [0, 0, 0, 1]

    const parts = rgb[1]
      .split(/[,\s/]+/)
      .filter(Boolean)
      .map(Number)
    return [parts[0], parts[1], parts[2], parts[3] ?? 1]
  }

  const composite = (
    foreground: [number, number, number, number],
    background: [number, number, number, number],
  ): [number, number, number, number] => {
    const alpha = foreground[3]
    return [
      foreground[0] * alpha + background[0] * (1 - alpha),
      foreground[1] * alpha + background[1] * (1 - alpha),
      foreground[2] * alpha + background[2] * (1 - alpha),
      1,
    ]
  }

  const luminance = (rgb: number[]): number => {
    const [r, g, b] = rgb.slice(0, 3).map((channel) => {
      const value = channel / 255
      return value <= 0.03928
        ? value / 12.92
        : Math.pow((value + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }

  // Modern CSS can serialize a mixed color as oklab(), which the simple
  // parser above does not understand. Folding the value through an sRGB
  // color-mix makes the browser return a color(srgb …) string we can read.
  const parseCssColor = (value: string): [number, number, number, number] => {
    const probe = document.createElement("span")
    probe.style.color = `color-mix(in srgb, ${value} 100%, ${value})`
    probe.style.display = "none"
    document.body.append(probe)
    const computed = getComputedStyle(probe).color
    probe.remove()
    return parse(computed)
  }

  const backgroundOf = (element: Element): [number, number, number, number] => {
    let current: Element | null = element
    while (current) {
      const color = parseCssColor(getComputedStyle(current).backgroundColor)
      if (color[3] > 0) return color
      current = current.parentElement
    }
    return [255, 255, 255, 1]
  }

  const failures: ContrastFailure[] = []
  const targets = document.querySelectorAll(".project-tag")

  for (const element of targets) {
    const rect = element.getBoundingClientRect()
    if (!rect.width || !rect.height) continue

    const textElement = element.querySelector("span") ?? element
    const background = backgroundOf(element)
    const foreground = composite(
      parse(getComputedStyle(textElement).color),
      background,
    )
    const ratio =
      (Math.max(luminance(foreground), luminance(background)) + 0.05) /
      (Math.min(luminance(foreground), luminance(background)) + 0.05)

    if (ratio < 4.5) {
      failures.push({
        text: element.textContent?.trim() ?? "",
        ratio: Math.round(ratio * 100) / 100,
        color: getComputedStyle(textElement).color,
        background: getComputedStyle(element).backgroundColor,
      })
    }
  }

  for (const sign of document.querySelectorAll(".skill-sign")) {
    const label = sign.querySelector<HTMLElement>(".skill-sign__label")
    if (!label) continue

    const rect = sign.getBoundingClientRect()
    if (!rect.width || !rect.height) continue

    const background = parseCssColor(
      getComputedStyle(sign).getPropertyValue("--sign-bg"),
    )
    const foreground = composite(
      parse(getComputedStyle(label).color),
      background,
    )
    const ratio =
      (Math.max(luminance(foreground), luminance(background)) + 0.05) /
      (Math.min(luminance(foreground), luminance(background)) + 0.05)

    if (ratio < 4.5) {
      failures.push({
        text: label.textContent?.trim() ?? "",
        ratio: Math.round(ratio * 100) / 100,
        color: getComputedStyle(label).color,
        background: getComputedStyle(sign).getPropertyValue("--sign-bg"),
      })
    }
  }

  return failures
}

for (const theme of ["light", "dark"] as const) {
  test(`skill signs and project tags meet WCAG AA in ${theme} mode`, async ({
    page,
  }) => {
    await page.goto("/")

    const buttonName = theme === "light" ? "Day theme" : "Night theme"
    await page.getByRole("button", { name: buttonName }).click()

    const html = page.locator("html")
    if (theme === "dark") {
      await expect(html).toHaveClass(/dark/)
    } else {
      await expect(html).not.toHaveClass(/dark/)
    }

    const failures = await page.evaluate(collectContrastFailures)
    expect(
      failures,
      `Low-contrast chips:\n${JSON.stringify(failures, null, 2)}`,
    ).toEqual([])
  })
}
