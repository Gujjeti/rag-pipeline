import { readFile } from 'node:fs/promises'

export async function LoadDocument(filePath) {
  return readFile(filePath, 'utf8')
}