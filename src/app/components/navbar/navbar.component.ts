import { UpperCasePipe } from "@angular/common"
import { Component, inject, signal } from "@angular/core"
import { TranslatePipe } from "@ngx-translate/core"

import { NAV_LINKS } from "../../data/nav-links"
import { LanguageService } from "../../services/language.service"
import { ThemeService } from "../../services/theme.service"

@Component({
  selector: "app-navbar",
  imports: [TranslatePipe, UpperCasePipe],
  templateUrl: "./navbar.component.html"
})
export class NavbarComponent {
  protected readonly links = NAV_LINKS
  protected readonly languageService = inject(LanguageService)
  protected readonly themeService = inject(ThemeService)
  protected readonly isMenuOpen = signal(false)

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen)
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false)
  }
}
