import { Component, DestroyRef, inject, signal, viewChild } from "@angular/core"
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from "@angular/forms"
import { TranslatePipe } from "@ngx-translate/core"

import { CONTACT_LIMITS } from "../../../../shared/contact"
import { ContactService } from "../../services/contact.service"
import { SocialLinksComponent } from "../social-links/social-links.component"
import { TurnstileWidgetComponent } from "../turnstile-widget/turnstile-widget.component"
import { emailAddress, notBlank } from "./contact-validators"

type SubmitStatus = "idle" | "sending" | "sent" | "failed"
type ContactField = "name" | "email" | "message" | "token"

const RESULT_VISIBLE_MS = 3000

@Component({
  selector: "app-contact",
  imports: [ReactiveFormsModule, TranslatePipe, SocialLinksComponent, TurnstileWidgetComponent],
  templateUrl: "./contact.component.html",
  styleUrl: "./contact.component.css"
})
export class ContactComponent {
  private readonly contactService = inject(ContactService)
  private readonly turnstile = viewChild.required(TurnstileWidgetComponent)
  private resultTimer?: ReturnType<typeof setTimeout>

  protected readonly limits = CONTACT_LIMITS
  protected readonly currentYear = new Date().getFullYear()
  protected readonly status = signal<SubmitStatus>("idle")
  protected readonly isVerificationUnavailable = signal(false)
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ["", [notBlank, Validators.maxLength(CONTACT_LIMITS.name)]],
    email: ["", [notBlank, emailAddress, Validators.maxLength(CONTACT_LIMITS.email)]],
    message: ["", [notBlank, Validators.maxLength(CONTACT_LIMITS.message)]],
    website: [""],
    token: ["", Validators.required]
  })

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.resultTimer))
  }

  protected hasError(field: ContactField, error: string): boolean {
    const control = this.form.controls[field]
    return control.touched && control.hasError(error)
  }

  protected updateToken(token: string | null): void {
    this.form.controls.token.setValue(token ?? "")
  }

  protected async submit(): Promise<void> {
    if (this.status() === "sending") {
      return
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return
    }

    clearTimeout(this.resultTimer)
    this.status.set("sending")
    try {
      await this.contactService.send(this.form.getRawValue())
      this.form.reset()
      this.showResult("sent")
    } catch {
      this.showResult("failed")
    }
    this.turnstile().reset()
  }

  private showResult(result: "sent" | "failed"): void {
    this.status.set(result)
    this.resultTimer = setTimeout(() => this.status.set("idle"), RESULT_VISIBLE_MS)
  }
}
