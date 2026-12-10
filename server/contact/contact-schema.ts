import { z } from "zod"

import { CONTACT_LIMITS } from "../../shared/contact"

const singleLine = (maxLength: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(maxLength)
    .regex(/^[^\r\n]+$/)

export const contactRequestSchema = z.object({
  name: singleLine(CONTACT_LIMITS.name),
  email: z.email().max(CONTACT_LIMITS.email),
  message: z.string().trim().min(1).max(CONTACT_LIMITS.message),
  website: z.literal(""),
  token: z.string().min(1).max(CONTACT_LIMITS.token)
})
