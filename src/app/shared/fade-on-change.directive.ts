import { Directive, ElementRef, effect, inject, input } from "@angular/core"

const FADE_IN: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }]
const FADE_IN_OPTIONS: KeyframeAnimationOptions = {
  duration: 300,
  easing: "ease-in"
}

@Directive({ selector: "[appFadeOnChange]" })
export class FadeOnChangeDirective {
  readonly appFadeOnChange = input.required<unknown>()

  private readonly element: HTMLElement = inject(ElementRef).nativeElement

  constructor() {
    let previousValue: unknown
    effect(() => {
      const value = this.appFadeOnChange()
      if (previousValue !== undefined && value !== previousValue) {
        this.fadeIn()
      }
      previousValue = value
    })
  }

  private fadeIn(): void {
    const prefersReducedMotion = this.element.ownerDocument.defaultView?.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (!prefersReducedMotion) {
      this.element.animate(FADE_IN, FADE_IN_OPTIONS)
    }
  }
}
