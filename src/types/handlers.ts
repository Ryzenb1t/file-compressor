// Shared "shapes" (types) used by more than one file.
// A type only describes data; it adds no code to the final website.

// A function that receives the photo the user picked and returns nothing.
export type FileSelectedHandler = (file: File) => void
