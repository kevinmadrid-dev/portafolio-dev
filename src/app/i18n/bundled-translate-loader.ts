import { TranslateLoader, TranslationObject } from "@ngx-translate/core"
import { Observable, of, throwError } from "rxjs"

import en from "../../assets/i18n/en.json"
import es from "../../assets/i18n/es.json"

const TRANSLATIONS: Readonly<Record<string, TranslationObject>> = { es, en }

export class BundledTranslateLoader implements TranslateLoader {
  getTranslation(language: string): Observable<TranslationObject> {
    const translation = TRANSLATIONS[language]
    return translation
      ? of(translation)
      : throwError(() => new Error(`Missing translation: ${language}`))
  }
}
