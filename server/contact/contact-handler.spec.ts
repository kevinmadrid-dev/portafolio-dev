import { beforeEach, describe, expect, it, vi } from "vitest"

import { ContactRequest } from "../../shared/contact"
import { SendMail, VerifyHuman, createContactHandler } from "./contact-handler"

const SITE = "https://portafolio.example"

const validRequest: ContactRequest = {
  name: "Ana Pérez",
  email: "ana@example.com",
  message: "Hola, Kevin",
  website: "",
  token: "turnstile-token"
}

const post = (body: unknown, headers: Record<string, string> = {}): Request =>
  new Request(`${SITE}/api/contact`, {
    method: "POST",
    headers: {
      origin: SITE,
      "content-type": "application/json",
      "x-forwarded-for": "203.0.113.7, 10.0.0.1",
      ...headers
    },
    body: typeof body === "string" ? body : JSON.stringify(body)
  })

describe("createContactHandler", () => {
  const verifyHuman = vi.fn<VerifyHuman>()
  const sendMail = vi.fn<SendMail>()
  const handle = createContactHandler({ verifyHuman, sendMail })

  const codeOf = async (response: Response) => ((await response.json()) as { code: string }).code

  beforeEach(() => {
    verifyHuman.mockReset().mockResolvedValue(true)
    sendMail.mockReset().mockResolvedValue()
    vi.spyOn(console, "warn").mockImplementation(() => undefined)
  })

  it("verifies the visitor and delivers a valid message", async () => {
    const response = await handle(post(validRequest))

    expect(response.status).toBe(200)
    expect(await codeOf(response)).toBe("sent")
    expect(verifyHuman).toHaveBeenCalledWith("turnstile-token", "203.0.113.7")
    expect(sendMail).toHaveBeenCalledWith({
      name: "Ana Pérez",
      email: "ana@example.com",
      message: "Hola, Kevin"
    })
  })

  it("rejects requests from another site", async () => {
    const response = await handle(post(validRequest, { origin: "https://evil.example" }))

    expect(response.status).toBe(403)
    expect(sendMail).not.toHaveBeenCalled()
    expect(console.warn).toHaveBeenCalledWith("contact_origin_rejected", {
      origin: "https://evil.example",
      expected: SITE
    })
  })

  it("rejects requests without origin", async () => {
    const request = new Request(`${SITE}/api/contact`, {
      method: "POST",
      body: JSON.stringify(validRequest)
    })

    expect((await handle(request)).status).toBe(403)
  })

  it("rejects methods other than POST", async () => {
    const response = await handle(new Request(`${SITE}/api/contact`))

    expect(response.status).toBe(405)
  })

  it.each([
    ["a filled honeypot", { ...validRequest, website: "https://spam.example" }],
    ["an invalid email", { ...validRequest, email: "not-an-email" }],
    ["a name with line breaks", { ...validRequest, name: "Ana\nBcc: x@example.com" }],
    ["a message that is too long", { ...validRequest, message: "x".repeat(201) }],
    ["a missing token", { ...validRequest, token: "" }]
  ])("rejects %s without verifying or sending", async (_case, body) => {
    const response = await handle(post(body))

    expect(response.status).toBe(400)
    expect(verifyHuman).not.toHaveBeenCalled()
    expect(sendMail).not.toHaveBeenCalled()
  })

  it("rejects a body that is not JSON", async () => {
    expect((await handle(post("{not json"))).status).toBe(400)
  })

  it("rejects an oversized body", async () => {
    const response = await handle(post({ ...validRequest, padding: "x".repeat(9000) }))

    expect(response.status).toBe(400)
  })

  it("does not send when the visitor is not verified as human", async () => {
    verifyHuman.mockResolvedValue(false)

    const response = await handle(post(validRequest))

    expect(response.status).toBe(403)
    expect(await codeOf(response)).toBe("verification_failed")
    expect(sendMail).not.toHaveBeenCalled()
  })

  it("logs a delivery failure without exposing it to the visitor", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)
    sendMail.mockRejectedValue(new Error("provider down: secret details"))

    const response = await handle(post(validRequest))

    expect(response.status).toBe(502)
    expect(await response.text()).not.toContain("secret")
    expect(console.error).toHaveBeenCalledWith(
      "contact_mail_failed",
      "provider down: secret details"
    )
  })
})
