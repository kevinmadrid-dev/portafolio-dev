import { Component } from "@angular/core"
import { TranslatePipe } from "@ngx-translate/core"

import { PROJECTS } from "../../data/projects"
import { ProjectCardComponent } from "../project-card/project-card.component"

@Component({
  selector: "app-projects",
  imports: [TranslatePipe, ProjectCardComponent],
  templateUrl: "./projects.component.html"
})
export class ProjectsComponent {
  protected readonly projects = PROJECTS
}
