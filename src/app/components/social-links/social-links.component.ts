import { Component } from "@angular/core"

import { SOCIAL_LINKS } from "../../data/social-links"

@Component({
  selector: "app-social-links",
  templateUrl: "./social-links.component.html",
  host: { class: "contents" }
})
export class SocialLinksComponent {
  protected readonly links = SOCIAL_LINKS
}
