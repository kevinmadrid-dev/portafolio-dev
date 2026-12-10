import { firstValueFrom } from "rxjs"

import { BundledTranslateLoader } from "./bundled-translate-loader"

describe("BundledTranslateLoader", () => {
  const loader = new BundledTranslateLoader()

  it("loads the spanish texts bundled with the build", async () => {
    const translation = await firstValueFrom(loader.getTranslation("es"))

    expect(translation["meta"]).toMatchObject({ title: "Kevin Madrid | Desarrollador Fullstack" })
  })

  it("fails for a language without texts", async () => {
    await expect(firstValueFrom(loader.getTranslation("fr"))).rejects.toThrow("fr")
  })
})
