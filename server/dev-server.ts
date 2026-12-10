import { IncomingMessage, ServerResponse, createServer } from "node:http"

import { CONTACT_ENDPOINT } from "../shared/contact"
import { SendMail, createContactHandler } from "./contact/contact-handler"
import { createProductionContactHandler } from "./contact/create-production-handler"
import { createTurnstileVerifier } from "./contact/turnstile-verifier"
import { requireEnv } from "./environment"

const PORT = 3000
const MAIL_VARIABLES = ["RESEND_API_KEY", "CONTACT_EMAIL"]

const skipMail: SendMail = async () => {
  console.info(`contact_mail_skipped: set ${MAIL_VARIABLES.join(" and ")} to send mail`)
}

const canSendMail = () => MAIL_VARIABLES.every((name) => process.env[name])

const createDevelopmentHandler = () =>
  canSendMail()
    ? createProductionContactHandler()
    : createContactHandler({
        verifyHuman: createTurnstileVerifier(requireEnv("TURNSTILE_SECRET_KEY")),
        sendMail: skipMail
      })

const readBody = async (incoming: IncomingMessage): Promise<string> => {
  const chunks: Buffer[] = []
  for await (const chunk of incoming) {
    chunks.push(chunk as Buffer)
  }
  return Buffer.concat(chunks).toString("utf8")
}

const toRequest = async (incoming: IncomingMessage): Promise<Request> => {
  const headers = new Headers()
  for (const [name, value] of Object.entries(incoming.headers)) {
    if (value !== undefined) {
      headers.set(name, Array.isArray(value) ? value.join(", ") : value)
    }
  }
  const method = incoming.method ?? "GET"
  return new Request(new URL(incoming.url ?? "/", `http://${incoming.headers.host}`), {
    method,
    headers,
    body: method === "POST" ? await readBody(incoming) : undefined
  })
}

const writeResponse = async (response: Response, outgoing: ServerResponse) => {
  outgoing.writeHead(response.status, Object.fromEntries(response.headers))
  outgoing.end(Buffer.from(await response.arrayBuffer()))
}

const handleContact = createDevelopmentHandler()

const serve = async (incoming: IncomingMessage, outgoing: ServerResponse) => {
  if (incoming.url !== CONTACT_ENDPOINT) {
    outgoing.writeHead(404).end()
    return
  }
  await writeResponse(await handleContact(await toRequest(incoming)), outgoing)
}

createServer((incoming, outgoing) =>
  serve(incoming, outgoing).catch((error: unknown) => {
    console.error("dev_server_request_failed", error)
    if (!outgoing.headersSent) {
      outgoing.writeHead(500)
    }
    outgoing.end()
  })
).listen(PORT, () => console.info(`api_listening port=${PORT}`))
