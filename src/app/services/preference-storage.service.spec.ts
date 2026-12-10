import { TestBed } from "@angular/core/testing"

import { PreferenceStorage } from "./preference-storage.service"

describe("PreferenceStorage", () => {
  const blockStorage = (): void => {
    const blocked = (): never => {
      throw new DOMException("Storage is blocked", "SecurityError")
    }
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked)
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked)
  }

  beforeEach(() => localStorage.clear())
  afterEach(() => vi.restoreAllMocks())

  it("writes and reads a preference", () => {
    const storage = TestBed.inject(PreferenceStorage)

    storage.write("theme", "dark")

    expect(storage.read("theme")).toBe("dark")
  })

  it("keeps working when the browser blocks storage", () => {
    blockStorage()
    const storage = TestBed.inject(PreferenceStorage)

    expect(() => storage.write("theme", "dark")).not.toThrow()
    expect(storage.read("theme")).toBeNull()
  })
})
