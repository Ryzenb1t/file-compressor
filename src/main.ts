// Entry point: the first code that runs. Its only job is to wire the pieces together.
import './styles/main.css'
import { getElement } from './utils/getElement.ts'
import { createHeader } from './ui/header.ts'
import { createFilePicker } from './ui/filePicker.ts'

const app = getElement<HTMLDivElement>('#app')

// For now we only log the chosen photo. Later steps will send it to core/ to compress.
function handleFileSelected(file: File): void {
  console.log('Picked:', file.name, file.type, `${file.size} bytes`)
}

app.append(createHeader(), createFilePicker(handleFileSelected))
