import { PLATFORM_ID } from "@angular/core"
import { TestBed } from "@angular/core/testing"

import { stubMatchMedia } from "../../testing/stub-match-media"
import { ThemeService } from "./theme.service"

describe("ThemeService", () => {
  const isDarkApplied = (): boolean =>
    document.documentElement.classList.contains("dark-theme")

  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove("dark-theme", "light-theme")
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
    expect(document.documentElement.classList.contains("light-theme")).toBe(true)
  })

  it("leaves the theme to the system preference while prerendering", () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: "server" }] })
    const service = TestBed.inject(ThemeService)

    service.init()

    expect(document.documentElement.className).toBe("")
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
