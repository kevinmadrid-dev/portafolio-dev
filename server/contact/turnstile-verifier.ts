import { VerifyHuman } from "./contact-handler"

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"

interface SiteverifyResult {
  readonly success: boolean
}

export const createTurnstileVerifier =
  (secretKey: string, fetcher: typeof fetch = fetch): VerifyHuman =>
  async (token, remoteIp) => {
    const form = new URLSearchParams({ secret: secretKey, response: token })
    if (remoteIp) {
      form.set("remoteip", remoteIp)
    }
    try {
      const response = await fetcher(SITEVERIFY_URL, { method: "POST", body: form })
      if (!response.ok) {
        return false
      }
      const result = (await response.json()) as SiteverifyResult
      return result.success === true
    } catch {
      return false
    }
  }
