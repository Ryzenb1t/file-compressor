import type { FileSelectedHandler } from '../types/handlers.ts'

// Builds the "choose a photo" control.
// It does not know what happens to the photo next; it just hands it to onFileSelected.
export function createFilePicker(onFileSelected: FileSelectedHandler): HTMLElement {
  const wrapper = document.createElement('div')
  wrapper.className = 'file-picker'

  const label = document.createElement('label')
  label.htmlFor = 'photo-input'
  label.textContent = 'Choose a photo'

  const input = document.createElement('input')
  input.type = 'file'
  input.id = 'photo-input'
  input.accept = 'image/*' // only offer image files in the picker

  // 'change' fires when the user picks a file (or a different one).
  input.addEventListener('change', () => {
    const file = input.files?.[0]
    if (file) {
      onFileSelected(file)
    }
  })

  wrapper.append(label, input)
  return wrapper
}
