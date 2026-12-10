import { isPlatformBrowser } from "@angular/common"
import { DOCUMENT, Injectable, PLATFORM_ID, inject, signal } from "@angular/core"

import { PreferenceStorage } from "./preference-storage.service"

export type Theme = "dark" | "light"

const STORAGE_KEY = "theme"
const THEME_CLASSES: Record<Theme, string> = { dark: "dark-theme", light: "light-theme" }

const isTheme = (value: string | null): value is Theme =>
  value === "dark" || value === "light"

@Injectable({ providedIn: "root" })
export class ThemeService {
  private readonly document = inject(DOCUMENT)
  private readonly storage = inject(PreferenceStorage)
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID))
  private readonly current = signal<Theme>(this.resolveInitialTheme())

  readonly theme = this.current.asReadonly()

  init(): void {
    if (this.isBrowser) {
      this.apply(this.current())
    }
  }

  toggle(): void {
    const next: Theme = this.current() === "dark" ? "light" : "dark"
    this.current.set(next)
    this.storage.write(STORAGE_KEY, next)
    this.apply(next)
  }

  private apply(theme: Theme): void {
    const { classList } = this.document.documentElement
    classList.remove(...Object.values(THEME_CLASSES))
    classList.add(THEME_CLASSES[theme])
  }

  private resolveInitialTheme(): Theme {
    const stored = this.storage.read(STORAGE_KEY)
    if (isTheme(stored)) {
      return stored
    }
    if (!this.isBrowser) {
      return "light"
    }
    const prefersDark = this.document.defaultView?.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
    return prefersDark ? "dark" : "light"
  }
}
