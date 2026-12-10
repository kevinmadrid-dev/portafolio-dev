import { Component } from "@angular/core"
import { TranslatePipe } from "@ngx-translate/core"

import { CURRICULUM_PATH } from "../../data/curriculum"
import { SocialLinksComponent } from "../social-links/social-links.component"

@Component({
  selector: "app-hero",
  imports: [TranslatePipe, SocialLinksComponent],
  templateUrl: "./hero.component.html"
})
export class HeroComponent {
  protected readonly curriculumPath = CURRICULUM_PATH
}
