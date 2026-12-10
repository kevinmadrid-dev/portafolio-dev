export interface Project {
  readonly id: string
  readonly image: string
  readonly repositoryUrl?: string
  readonly demoUrl?: string
}

export const PROJECTS: readonly Project[] = [
  {
    id: "textEncryptor",
    image: "assets/proyectos/decrypter-encryptor-text.png",
    repositoryUrl: "https://github.com/kevinmadrid-dev/decrypter-encryptor-text",
    demoUrl: "https://decrypter-encryptor-text.vercel.app/"
  },
  {
    id: "geoExplorer",
    image: "assets/proyectos/geo-explorer.png",
    repositoryUrl: "https://github.com/kevinmadrid-dev/frontend-tech-test",
    demoUrl: "https://frontend-tech-test-theta.vercel.app"
  },
  {
    id: "doguitoPetshop",
    image: "assets/proyectos/doguito-petshop.png",
    repositoryUrl: "https://github.com/kevinmadrid-dev/spa-petclinic",
    demoUrl: "https://react-spa-petclinic.vercel.app/"
  },
  {
    id: "cashFlow",
    image: "assets/proyectos/cash-flow.png",
    repositoryUrl: "https://github.com/kevinmadrid-dev/cash-flow",
    demoUrl: "https://cash-flow-puce.vercel.app/"
  },
  {
    id: "gifsApp",
    image: "assets/proyectos/gif-app.png",
    repositoryUrl: "https://github.com/kevinmadrid-dev/gifs-app",
    demoUrl: "https://gifs-app-two-delta.vercel.app/"
  },
  {
    id: "comingSoon",
    image: "assets/project.webp"
  }
]
