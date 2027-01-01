// LaTeX-style labels such as "sec:practice" are invalid CSS id selectors,
// so every rendered id and in-page href is normalised through this helper.
export function anchorId(label: string) {
  return label.replace(/[^A-Za-z0-9_-]+/g, '-')
}
