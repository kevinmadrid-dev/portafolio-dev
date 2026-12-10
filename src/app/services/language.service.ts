import { DOCUMENT, Injectable, computed, inject, signal } from "@angular/core"
import { Meta, Title } from "@angular/platform-browser"
import { TranslateService } from "@ngx-translate/core"
import { EMPTY, Observable, catchError, tap } from "rxjs"

import { PreferenceStorage } from "./preference-storage.service"

export type Language = "es" | "en"

const STORAGE_KEY = "language"
const DEFAULT_LANGUAGE: Language = "es"
const SUPPORTED_LANGUAGES: readonly string[] = ["es", "en"]

const isLanguage = (value: string | null): value is Language =>
  value !== null && SUPPORTED_LANGUAGES.includes(value)

@Injectable({ providedIn: "root" })
export class LanguageService {
  private readonly translate = inject(TranslateService)
  private readonly document = inject(DOCUMENT)
  private readonly title = inject(Title)
  private readonly meta = inject(Meta)
  private readonly storage = inject(PreferenceStorage)
  private readonly current = signal<Language>(this.readStoredLanguage())

  readonly language = this.current.asReadonly()
  readonly alternateLanguage = computed<Language>(() =>
    this.current() === "es" ? "en" : "es"
  )

  init(): Observable<unknown> {
    return this.use(this.current())
  }

  toggle(): void {
    const next = this.alternateLanguage()
    this.use(next).subscribe(() => this.storage.write(STORAGE_KEY, next))
  }

  private use(language: Language): Observable<unknown> {
    return this.translate.use(language).pipe(
      tap(() => this.select(language)),
      catchError(() => EMPTY)
    )
  }

  private select(language: Language): void {
    this.current.set(language)
    this.document.documentElement.lang = language
    this.title.setTitle(this.translate.instant("meta.title"))
    this.meta.updateTag({
      name: "description",
      content: this.translate.instant("meta.description")
    })
  }

  private readStoredLanguage(): Language {
    const stored = this.storage.read(STORAGE_KEY)
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE
  }
}
