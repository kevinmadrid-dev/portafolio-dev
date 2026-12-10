import { Component, computed, input } from "@angular/core"
import { TranslatePipe } from "@ngx-translate/core"

import { Project } from "../../data/projects"

@Component({
  selector: "app-project-card",
  imports: [TranslatePipe],
  templateUrl: "./project-card.component.html"
})
export class ProjectCardComponent {
  readonly project = input.required<Project>()

  protected readonly titleKey = computed(() => `projects.items.${this.project().id}.title`)
  protected readonly descriptionKey = computed(
    () => `projects.items.${this.project().id}.description`
  )
}
