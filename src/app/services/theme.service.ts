import { DOCUMENT, Injectable, inject, signal } from "@angular/core"

import { PreferenceStorage } from "./preference-storage.service"

export type Theme = "dark" | "light"

const STORAGE_KEY = "theme"
const DARK_THEME_CLASS = "dark-theme"

const isTheme = (value: string | null): value is Theme =>
  value === "dark" || value === "light"

@Injectable({ providedIn: "root" })
export class ThemeService {
  private readonly document = inject(DOCUMENT)
  private readonly storage = inject(PreferenceStorage)
  private readonly current = signal<Theme>(this.resolveInitialTheme())

  readonly theme = this.current.asReadonly()

  init(): void {
    this.apply(this.current())
  }

  toggle(): void {
    const next: Theme = this.current() === "dark" ? "light" : "dark"
    this.current.set(next)
    this.storage.write(STORAGE_KEY, next)
    this.apply(next)
  }

  private apply(theme: Theme): void {
    this.document.documentElement.classList.toggle(DARK_THEME_CLASS, theme === "dark")
  }

  private resolveInitialTheme(): Theme {
    const stored = this.storage.read(STORAGE_KEY)
    if (isTheme(stored)) {
      return stored
    }
    const prefersDark = this.document.defaultView?.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
    return prefersDark ? "dark" : "light"
  }
}
