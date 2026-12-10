import { Resend } from "resend"

import { ContactMessage } from "../../shared/contact"
import { SendMail } from "./contact-handler"

const SENDER = "Portafolio <onboarding@resend.dev>"
const RECEIVED_AT_FORMAT = new Intl.DateTimeFormat("es-PE", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Lima"
})

export interface ResendMailerOptions {
  readonly apiKey: string
  readonly recipient: string
}

export const formatContactEmail = (message: ContactMessage, receivedAt: Date) => ({
  subject: `Portafolio: mensaje de ${message.name}`,
  text: [
    `Nombre: ${message.name}`,
    `Correo: ${message.email}`,
    `Recibido: ${RECEIVED_AT_FORMAT.format(receivedAt)}`,
    "",
    message.message
  ].join("\n")
})

export const createResendMailer = ({ apiKey, recipient }: ResendMailerOptions): SendMail => {
  const resend = new Resend(apiKey)
  return async (message) => {
    const { error } = await resend.emails.send({
      from: SENDER,
      to: recipient,
      replyTo: message.email,
      ...formatContactEmail(message, new Date())
    })
    if (error) {
      throw new Error(`${error.name}: ${error.message}`)
    }
  }
}
