import { DOCUMENT, Injectable, inject } from "@angular/core"

const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"

export interface TurnstileRenderOptions {
  readonly sitekey: string
  readonly theme: "light" | "dark"
  readonly language: string
  readonly callback: (token: string) => void
  readonly "expired-callback": () => void
  readonly "error-callback": () => void
}

export interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileRenderOptions): string
  reset(widgetId: string): void
  remove(widgetId: string): void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

@Injectable({ providedIn: "root" })
export class TurnstileLoader {
  private readonly document = inject(DOCUMENT)
  private api?: Promise<TurnstileApi>

  load(): Promise<TurnstileApi> {
    this.api ??= this.injectScript()
    return this.api
  }

  private injectScript(): Promise<TurnstileApi> {
    return new Promise((resolve, reject) => {
      const script = this.document.createElement("script")
      script.src = TURNSTILE_SCRIPT_URL
      script.async = true
      const fail = (reason: string) => {
        this.api = undefined
        script.remove()
        reject(new Error(reason))
      }
      script.onload = () => {
        const api = this.document.defaultView?.turnstile
        if (api) {
          resolve(api)
        } else {
          fail("Turnstile is not available")
        }
      }
      script.onerror = () => fail("Turnstile failed to load")
      this.document.head.appendChild(script)
    })
  }
}
