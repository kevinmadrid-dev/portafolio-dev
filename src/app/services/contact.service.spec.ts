import { provideHttpClient } from "@angular/common/http"
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing"
import { TestBed } from "@angular/core/testing"

import { ContactRequest } from "../../../shared/contact"
import { ContactService } from "./contact.service"

describe("ContactService", () => {
  const request: ContactRequest = {
    name: "Ana Pérez",
    email: "ana@example.com",
    message: "Hola, Kevin",
    website: "",
    token: "turnstile-token"
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
  })

  afterEach(() => TestBed.inject(HttpTestingController).verify())

  it("posts the message to the contact function", async () => {
    const sending = TestBed.inject(ContactService).send(request)

    const call = TestBed.inject(HttpTestingController).expectOne("/api/contact")
    expect(call.request.method).toBe("POST")
    expect(call.request.body).toEqual(request)
    call.flush({ code: "sent" })

    await expect(sending).resolves.toBeUndefined()
  })

  it("fails when the contact function rejects the message", async () => {
    const sending = TestBed.inject(ContactService).send(request)

    TestBed.inject(HttpTestingController)
      .expectOne("/api/contact")
      .flush({ code: "verification_failed" }, { status: 403, statusText: "Forbidden" })

    await expect(sending).rejects.toBeDefined()
  })
})
