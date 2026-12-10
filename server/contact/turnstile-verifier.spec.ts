import { describe, expect, it, vi } from "vitest"

import { createTurnstileVerifier } from "./turnstile-verifier"

const respondWith = (body: unknown, status = 200) =>
  vi.fn<typeof fetch>().mockResolvedValue(Response.json(body, { status }))

describe("createTurnstileVerifier", () => {
  it("accepts a token that Cloudflare confirms", async () => {
    const fetcher = respondWith({ success: true })
    const verify = createTurnstileVerifier("secret", fetcher)

    expect(await verify("token", "203.0.113.7")).toBe(true)

    const [, init] = fetcher.mock.calls[0]
    const form = init?.body as URLSearchParams
    expect(form.get("secret")).toBe("secret")
    expect(form.get("response")).toBe("token")
    expect(form.get("remoteip")).toBe("203.0.113.7")
  })

  it("rejects a token that Cloudflare refuses", async () => {
    const verify = createTurnstileVerifier("secret", respondWith({ success: false }))

    expect(await verify("token", undefined)).toBe(false)
  })

  it("rejects when Cloudflare answers with an error status", async () => {
    const verify = createTurnstileVerifier("secret", respondWith({}, 500))

    expect(await verify("token", undefined)).toBe(false)
  })

  it("rejects when Cloudflare cannot be reached", async () => {
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(new Error("offline"))
    const verify = createTurnstileVerifier("secret", fetcher)

    expect(await verify("token", undefined)).toBe(false)
  })
})
