import { HttpClient } from "@angular/common/http"
import { Injectable, inject } from "@angular/core"
import { firstValueFrom } from "rxjs"

import { CONTACT_ENDPOINT, ContactRequest } from "../../../shared/contact"

@Injectable({ providedIn: "root" })
export class ContactService {
  private readonly http = inject(HttpClient)

  async send(request: ContactRequest): Promise<void> {
    await firstValueFrom(this.http.post(CONTACT_ENDPOINT, request))
  }
}
