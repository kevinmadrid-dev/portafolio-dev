import { requireEnv } from "../environment"
import { createContactHandler } from "./contact-handler"
import { createResendMailer } from "./resend-mailer"
import { createTurnstileVerifier } from "./turnstile-verifier"

export const createProductionContactHandler = () =>
  createContactHandler({
    verifyHuman: createTurnstileVerifier(requireEnv("TURNSTILE_SECRET_KEY")),
    sendMail: createResendMailer({
      apiKey: requireEnv("RESEND_API_KEY"),
      recipient: requireEnv("CONTACT_EMAIL")
    })
  })
