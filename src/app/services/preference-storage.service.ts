import { DOCUMENT, Injectable, inject } from "@angular/core"

@Injectable({ providedIn: "root" })
export class PreferenceStorage {
  private readonly window = inject(DOCUMENT).defaultView

  read(key: string): string | null {
    try {
      return this.window?.localStorage.getItem(key) ?? null
    } catch {
      return null
    }
  }

  write(key: string, value: string): void {
    try {
      this.window?.localStorage.setItem(key, value)
    } catch {
      return
    }
  }
}
