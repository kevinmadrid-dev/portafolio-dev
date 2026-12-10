import { Component, input } from "@angular/core"

import { Skill } from "../../data/skills"

@Component({
  selector: "app-skill-card",
  templateUrl: "./skill-card.component.html"
})
export class SkillCardComponent {
  readonly skill = input.required<Skill>()
}
