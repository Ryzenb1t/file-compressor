// Builds the title area at the top of the page.
export function createHeader(): HTMLElement {
  const header = document.createElement('header')

  const title = document.createElement('h1')
  title.textContent = 'File Compressor'

  const tagline = document.createElement('p')
  tagline.textContent = 'Your photos never leave your browser.'

  header.append(title, tagline)
  return header
}
