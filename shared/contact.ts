export const CONTACT_ENDPOINT = "/api/contact"

export const CONTACT_LIMITS = {
  name: 25,
  email: 50,
  message: 200,
  token: 2048
} as const

export interface ContactMessage {
  readonly name: string
  readonly email: string
  readonly message: string
}

export interface ContactRequest extends ContactMessage {
  readonly website: string
  readonly token: string
}
