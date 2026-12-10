import { ApplicationConfig, mergeApplicationConfig } from "@angular/core"
import { provideServerRendering, withRoutes } from "@angular/ssr"
import { provideTranslateLoader } from "@ngx-translate/core"

import { appConfig } from "./app.config"
import { serverRoutes } from "./app.routes.server"
import { BundledTranslateLoader } from "./i18n/bundled-translate-loader"

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    provideTranslateLoader(BundledTranslateLoader)
  ]
}

export const config = mergeApplicationConfig(appConfig, serverConfig)
