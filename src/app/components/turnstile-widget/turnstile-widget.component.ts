import { Component, DestroyRef, ElementRef, afterRenderEffect, inject, output } from "@angular/core"

import { environment } from "../../../environments/environment"
import { Language, LanguageService } from "../../services/language.service"
import { Theme, ThemeService } from "../../services/theme.service"
import { TurnstileApi, TurnstileLoader } from "./turnstile-loader.service"

@Component({
  selector: "app-turnstile-widget",
  template: "",
  host: { class: "flex min-h-[65px] justify-center" }
})
export class TurnstileWidgetComponent {
  readonly tokenChange = output<string | null>()
  readonly unavailable = output<void>()

  private readonly host: HTMLElement = inject(ElementRef).nativeElement
  private readonly loader = inject(TurnstileLoader)
  private readonly language = inject(LanguageService).language
  private readonly theme = inject(ThemeService).theme
  private api?: TurnstileApi
  private widgetId?: string
  private isDestroyed = false

  constructor() {
    afterRenderEffect(() => this.render(this.theme(), this.language()))
    inject(DestroyRef).onDestroy(() => {
      this.isDestroyed = true
      this.removeWidget()
    })
  }

  reset(): void {
    this.tokenChange.emit(null)
    if (this.api && this.widgetId) {
      this.api.reset(this.widgetId)
    }
  }

  private async render(theme: Theme, language: Language): Promise<void> {
    const api = await this.loadApi()
    if (!api || this.isDestroyed) {
      return
    }
    this.removeWidget()
    this.tokenChange.emit(null)
    try {
      this.widgetId = api.render(this.host, {
        sitekey: environment.turnstileSiteKey,
        theme,
        language,
        callback: (token) => this.tokenChange.emit(token),
        "expired-callback": () => this.tokenChange.emit(null),
        "error-callback": () => this.tokenChange.emit(null)
      })
    } catch {
      this.unavailable.emit()
    }
  }

  private async loadApi(): Promise<TurnstileApi | undefined> {
    try {
      this.api = await this.loader.load()
      return this.api
    } catch {
      this.unavailable.emit()
      return undefined
    }
  }

  private removeWidget(): void {
    if (this.api && this.widgetId) {
      this.api.remove(this.widgetId)
      this.widgetId = undefined
    }
  }
}
