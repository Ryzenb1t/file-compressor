// Finds an element on the page by CSS selector.
// If it is missing, it stops with a clear error instead of failing later in a confusing way.
export function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector)
  if (element === null) {
    throw new Error(`Could not find an element matching "${selector}"`)
  }
  return element
}
