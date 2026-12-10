import { VerifyHuman } from "./contact-handler"

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"

interface SiteverifyResult {
  readonly success: boolean
  readonly "error-codes"?: readonly string[]
}

const requestVerification = async (
  fetcher: typeof fetch,
  form: URLSearchParams
): Promise<SiteverifyResult> => {
  const response = await fetcher(SITEVERIFY_URL, { method: "POST", body: form })
  if (!response.ok) {
    throw new Error(`siteverify status ${response.status}`)
  }
  return (await response.json()) as SiteverifyResult
}

export const createTurnstileVerifier =
  (secretKey: string, fetcher: typeof fetch = fetch): VerifyHuman =>
  async (token, remoteIp) => {
    const form = new URLSearchParams({ secret: secretKey, response: token })
    if (remoteIp) {
      form.set("remoteip", remoteIp)
    }
    try {
      const result = await requestVerification(fetcher, form)
      if (result.success !== true) {
        console.warn("turnstile_rejected", { errorCodes: result["error-codes"] ?? [] })
      }
      return result.success === true
    } catch (error) {
      console.error("turnstile_unreachable", error)
      return false
    }
  }
