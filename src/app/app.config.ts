import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners
} from "@angular/core"
import { provideHttpClient, withFetch } from "@angular/common/http"
import { provideClientHydration, withNoIncrementalHydration } from "@angular/platform-browser"
import { provideTranslateService } from "@ngx-translate/core"
import { provideTranslateHttpLoader } from "@ngx-translate/http-loader"

import { LanguageService } from "./services/language.service"
import { ThemeService } from "./services/theme.service"

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withNoIncrementalHydration()),
    provideHttpClient(withFetch()),
    provideTranslateService({
      fallbackLang: "es",
      loader: provideTranslateHttpLoader({ prefix: "./assets/i18n/", suffix: ".json" })
    }),
    provideAppInitializer(() => inject(ThemeService).init()),
    provideAppInitializer(() => inject(LanguageService).init())
  ]
}
