import { describe, expect, it } from "vitest"

import { formatContactEmail } from "./resend-mailer"

describe("formatContactEmail", () => {
  it("builds a plain text email with the visitor data and Lima time", () => {
    const email = formatContactEmail(
      { name: "Ana Pérez", email: "ana@example.com", message: "Hola, Kevin" },
      new Date("2026-12-09T20:30:00Z")
    )

    expect(email.subject).toBe("Portafolio: mensaje de Ana Pérez")
    expect(email.text).toContain("Correo: ana@example.com")
    expect(email.text).toContain("3:30")
    expect(email.text.endsWith("Hola, Kevin")).toBe(true)
  })
})
