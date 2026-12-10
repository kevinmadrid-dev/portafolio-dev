export interface Skill {
  readonly name: string
  readonly icon: string
}

const skill = (name: string, iconFile: string): Skill => ({
  name,
  icon: `assets/icons/${iconFile}.svg`
})

export const SKILL_ROWS: readonly (readonly Skill[])[] = [
  [
    skill("HTML", "html"),
    skill("CSS", "css"),
    skill("JavaScript", "javascript"),
    skill("TypeScript", "typescript")
  ],
  [
    skill("Tailwind", "tailwind"),
    skill("Bootstrap", "bootstrap"),
    skill("Angular", "angular"),
    skill("Vue", "vue"),
    skill("React", "react")
  ],
  [
    skill("PHP", "php"),
    skill("Java", "java"),
    skill("Spring", "spring"),
    skill("NodeJS", "nodejs")
  ],
  [
    skill("GitHub", "github"),
    skill("Figma", "figma"),
    skill("MySQL", "mysql"),
    skill("PostgreSQL", "postgresql"),
    skill("Notion", "notion"),
    skill("Vercel", "vercel")
  ]
]
