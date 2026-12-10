import { TestBed } from "@angular/core/testing"
import { provideTranslateLoader, provideTranslateService } from "@ngx-translate/core"
import { throwError } from "rxjs"

import { LanguageService } from "./language.service"

describe("LanguageService", () => {
  const createService = (): LanguageService => {
    TestBed.configureTestingModule({ providers: [provideTranslateService()] })
    return TestBed.inject(LanguageService)
  }

  const openGraph = (property: string): string | null | undefined =>
    document.head.querySelector(`meta[property="${property}"]`)?.getAttribute("content")

  beforeEach(() => localStorage.clear())

  it("starts in spanish on the first visit", () => {
    expect(createService().language()).toBe("es")
  })

  it("restores the language chosen on a previous visit", () => {
    localStorage.setItem("language", "en")
    expect(createService().language()).toBe("en")
  })

  it("ignores an unsupported stored language", () => {
    localStorage.setItem("language", "fr")
    expect(createService().language()).toBe("es")
  })

  it("toggles, remembers and updates the document language", () => {
    const service = createService()

    service.toggle()

    expect(service.language()).toBe("en")
    expect(service.alternateLanguage()).toBe("es")
    expect(localStorage.getItem("language")).toBe("en")
    expect(document.documentElement.lang).toBe("en")
    expect(document.title).toBe("meta.title")
    expect(openGraph("og:title")).toBe("meta.title")
    expect(openGraph("og:locale")).toBe("en_US")
  })

  it("lets the page start and keeps the language when translations fail", () => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService({
          loader: provideTranslateLoader(() => ({
            getTranslation: () => throwError(() => new Error("offline"))
          }))
        })
      ]
    })
    const service = TestBed.inject(LanguageService)
    const onError = vi.fn()
    const onComplete = vi.fn()

    service.init().subscribe({ error: onError, complete: onComplete })
    service.toggle()

    expect(onError).not.toHaveBeenCalled()
    expect(onComplete).toHaveBeenCalled()
    expect(service.language()).toBe("es")
    expect(localStorage.getItem("language")).toBeNull()
  })
})
