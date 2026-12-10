import { Component } from "@angular/core"
import { TranslatePipe } from "@ngx-translate/core"

import { SKILL_ROWS } from "../../data/skills"
import { SkillCardComponent } from "../skill-card/skill-card.component"

@Component({
  selector: "app-about",
  imports: [TranslatePipe, SkillCardComponent],
  templateUrl: "./about.component.html"
})
export class AboutComponent {
  protected readonly skillRows = SKILL_ROWS
}
