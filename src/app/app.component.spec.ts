import { TestBed } from "@angular/core/testing"
import { provideTranslateService } from "@ngx-translate/core"

import { stubMatchMedia } from "../testing/stub-match-media"
import { AppComponent } from "./app.component"

describe("AppComponent", () => {
  it("renders every section with its spanish anchor", async () => {
    stubMatchMedia(false)
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideTranslateService()]
    })
    const fixture = TestBed.createComponent(AppComponent)

    await fixture.whenStable()

    const element: HTMLElement = fixture.nativeElement
    for (const sectionId of ["inicio", "sobre-mi", "proyectos", "contacto"]) {
      expect(element.querySelector(`#${sectionId}`)).not.toBeNull()
    }
  })
})
