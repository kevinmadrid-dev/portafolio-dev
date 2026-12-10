import { TestBed } from "@angular/core/testing"

import { stubMatchMedia } from "../../testing/stub-match-media"
import { ThemeService } from "./theme.service"

describe("ThemeService", () => {
  const isDarkApplied = (): boolean =>
    document.documentElement.classList.contains("dark-theme")

  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove("dark-theme")
  })

  it("follows the system preference when nothing is stored", () => {
    stubMatchMedia(true)
    const service = TestBed.inject(ThemeService)

    service.init()

    expect(service.theme()).toBe("dark")
    expect(isDarkApplied()).toBe(true)
  })

  it("prefers the theme chosen on a previous visit", () => {
    stubMatchMedia(true)
    localStorage.setItem("theme", "light")
    const service = TestBed.inject(ThemeService)

    service.init()

    expect(service.theme()).toBe("light")
    expect(isDarkApplied()).toBe(false)
  })

  it("toggles and remembers the theme", () => {
    stubMatchMedia(false)
    const service = TestBed.inject(ThemeService)

    service.toggle()

    expect(service.theme()).toBe("dark")
    expect(isDarkApplied()).toBe(true)
    expect(localStorage.getItem("theme")).toBe("dark")
  })
})
