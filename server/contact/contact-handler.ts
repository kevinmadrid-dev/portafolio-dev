import { ContactMessage } from "../../shared/contact"
import { contactRequestSchema } from "./contact-schema"

export type VerifyHuman = (token: string, remoteIp: string | undefined) => Promise<boolean>
export type SendMail = (message: ContactMessage) => Promise<void>

export interface ContactHandlerDependencies {
  readonly verifyHuman: VerifyHuman
  readonly sendMail: SendMail
}

const MAX_BODY_BYTES = 8 * 1024

const reply = (status: number, code: string): Response =>
  Response.json({ code }, { status, headers: { "Cache-Control": "no-store" } })

const isSameOrigin = (request: Request): boolean => {
  const origin = request.headers.get("origin")
  const expected = new URL(request.url).origin
  if (origin === expected) {
    return true
  }
  console.warn("contact_origin_rejected", { origin, expected })
  return false
}

const clientIp = (request: Request): string | undefined =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined

const readJson = async (request: Request): Promise<unknown> => {
  const body = await request.text()
  if (new TextEncoder().encode(body).length > MAX_BODY_BYTES) {
    throw new RangeError("Body too large")
  }
  return JSON.parse(body)
}

export const createContactHandler =
  ({ verifyHuman, sendMail }: ContactHandlerDependencies) =>
  async (request: Request): Promise<Response> => {
    if (request.method !== "POST") {
      return reply(405, "method_not_allowed")
    }
    if (!isSameOrigin(request)) {
      return reply(403, "forbidden_origin")
    }

    let body: unknown
    try {
      body = await readJson(request)
    } catch {
      return reply(400, "invalid_request")
    }

    const parsed = contactRequestSchema.safeParse(body)
    if (!parsed.success) {
      return reply(400, "invalid_request")
    }

    const { token, name, email, message } = parsed.data
    if (!(await verifyHuman(token, clientIp(request)))) {
      return reply(403, "verification_failed")
    }

    try {
      await sendMail({ name, email, message })
    } catch (error) {
      console.error("contact_mail_failed", error instanceof Error ? error.message : error)
      return reply(502, "delivery_failed")
    }
    return reply(200, "sent")
  }
