export const stubMatchMedia = (matches: boolean): void => {
  window.matchMedia = vi.fn().mockReturnValue({ matches })
}
