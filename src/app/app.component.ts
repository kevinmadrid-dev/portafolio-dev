import { Component, inject } from "@angular/core"

import { AboutComponent } from "./components/about/about.component"
import { ContactComponent } from "./components/contact/contact.component"
import { HeroComponent } from "./components/hero/hero.component"
import { NavbarComponent } from "./components/navbar/navbar.component"
import { ProjectsComponent } from "./components/projects/projects.component"
import { LanguageService } from "./services/language.service"
import { FadeOnChangeDirective } from "./shared/fade-on-change.directive"

@Component({
  selector: "app-root",
  imports: [
    FadeOnChangeDirective,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ProjectsComponent,
    ContactComponent
  ],
  templateUrl: "./app.component.html"
})
export class AppComponent {
  protected readonly language = inject(LanguageService).language
}
