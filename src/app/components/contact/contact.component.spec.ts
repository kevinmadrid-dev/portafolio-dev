import { ComponentFixture, TestBed } from "@angular/core/testing"
import { provideTranslateService } from "@ngx-translate/core"

import { ContactMessage, ContactRequest } from "../../../../shared/contact"
import { query } from "../../../testing/query"
import { stubMatchMedia } from "../../../testing/stub-match-media"
import { ContactService } from "../../services/contact.service"
import { ThemeService } from "../../services/theme.service"
import {
  TurnstileApi,
  TurnstileLoader,
  TurnstileRenderOptions
} from "../turnstile-widget/turnstile-loader.service"
import { ContactComponent } from "./contact.component"

describe("ContactComponent", () => {
  const send = vi.fn<(request: ContactRequest) => Promise<void>>()
  const turnstile = {
    render: vi.fn<TurnstileApi["render"]>(),
    reset: vi.fn<TurnstileApi["reset"]>(),
    remove: vi.fn<TurnstileApi["remove"]>()
  }
  const load = vi.fn<TurnstileLoader["load"]>()
  const validMessage: ContactMessage = {
    name: "Ana Pérez",
    email: "ana@example.com",
    message: "Hola, Kevin"
  }
  let fixture: ComponentFixture<ContactComponent>
  let solveChallenge: (token: string) => void

  const element = (): HTMLElement => fixture.nativeElement
  const field = (name: keyof ContactMessage): HTMLInputElement =>
    query(element(), `[formControlName="${name}"]`)

  const fill = (contactMessage: ContactMessage): void => {
    for (const name of ["name", "email", "message"] as const) {
      field(name).value = contactMessage[name]
      field(name).dispatchEvent(new Event("input"))
    }
  }

  const submit = async (): Promise<void> => {
    query(element(), "form").dispatchEvent(new Event("submit"))
    await fixture.whenStable()
  }

  beforeEach(async () => {
    stubMatchMedia(false)
    send.mockReset()
    turnstile.reset.mockReset()
    turnstile.remove.mockReset()
    load.mockReset().mockResolvedValue(turnstile)
    turnstile.render.mockReset().mockImplementation((_container, options: TurnstileRenderOptions) => {
      solveChallenge = options.callback
      return "widget-1"
    })
    TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [
        provideTranslateService(),
        { provide: ContactService, useValue: { send } },
        { provide: TurnstileLoader, useValue: { load } }
      ]
    })
    fixture = TestBed.createComponent(ContactComponent)
    await fixture.whenStable()
    await vi.waitFor(() => expect(turnstile.render).toHaveBeenCalled())
  })

  it("does not send an incomplete message", async () => {
    await submit()

    expect(send).not.toHaveBeenCalled()
    expect(element().textContent).toContain("contact.nameRequired")
  })

  it("rejects an invalid email", async () => {
    fill({ ...validMessage, email: "not-an-email" })

    await submit()

    expect(send).not.toHaveBeenCalled()
    expect(element().textContent).toContain("contact.emailInvalid")
  })

  it("rejects blank fields and an email without a domain extension", async () => {
    fill({ name: "   ", email: "ana@localhost", message: "   " })

    await submit()

    expect(send).not.toHaveBeenCalled()
    expect(element().textContent).toContain("contact.nameRequired")
    expect(element().textContent).toContain("contact.emailInvalid")
    expect(element().textContent).toContain("contact.messageRequired")
  })

  it("tells the visitor when the verification cannot load", async () => {
    load.mockRejectedValue(new Error("blocked"))
    fixture = TestBed.createComponent(ContactComponent)

    await fixture.whenStable()

    await vi.waitFor(() =>
      expect(element().textContent).toContain("contact.verificationUnavailable")
    )
  })

  it("renders the verification again when the theme changes", async () => {
    TestBed.inject(ThemeService).toggle()

    await fixture.whenStable()

    await vi.waitFor(() => expect(turnstile.render).toHaveBeenCalledTimes(2))
    expect(turnstile.remove).toHaveBeenCalledWith("widget-1")
    expect(turnstile.render.mock.lastCall?.[1].theme).toBe("dark")
  })

  it("asks for the human verification before sending", async () => {
    fill(validMessage)

    await submit()

    expect(send).not.toHaveBeenCalled()
    expect(element().textContent).toContain("contact.verificationRequired")
  })

  it("sends a verified message, clears the form and resets the verification", async () => {
    send.mockResolvedValue()
    fill(validMessage)
    solveChallenge("turnstile-token")

    await submit()

    expect(send).toHaveBeenCalledWith({ ...validMessage, website: "", token: "turnstile-token" })
    await vi.waitFor(() => expect(element().textContent).toContain("contact.sent"))
    expect(field("name").value).toBe("")
    expect(turnstile.reset).toHaveBeenCalledWith("widget-1")
  })

  it("tells the visitor when sending fails and keeps the message", async () => {
    send.mockRejectedValue(new Error("network"))
    fill(validMessage)
    solveChallenge("turnstile-token")

    await submit()

    await vi.waitFor(() => expect(element().textContent).toContain("contact.failed"))
    expect(field("name").value).toBe(validMessage.name)
    expect(turnstile.reset).toHaveBeenCalledWith("widget-1")
  })
})
