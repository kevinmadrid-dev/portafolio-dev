export interface NavLink {
  readonly fragment: string
  readonly labelKey: string
}

export const NAV_LINKS: readonly NavLink[] = [
  { fragment: "inicio", labelKey: "nav.home" },
  { fragment: "sobre-mi", labelKey: "nav.about" },
  { fragment: "proyectos", labelKey: "nav.projects" },
  { fragment: "contacto", labelKey: "nav.contact" }
]
