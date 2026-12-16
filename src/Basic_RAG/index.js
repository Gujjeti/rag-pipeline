import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { LoadDocument } from './Loading_Docs.js'
import { ChunkDocument } from './Chunk_Document.js'
import { createEmbeddings } from './CreateEmbeddings.js'
import { StoreEmbeddings } from './Store_Embeddings.js'

// ...existing code...

(async () => {
  const filePath = resolve(dirname(fileURLToPath(import.meta.url)), 'Docs/Sam.txt')
  const data = await LoadDocument(filePath)
  const chunks = await ChunkDocument(data)
  const embeddings = await createEmbeddings(chunks);
  await StoreEmbeddings(filePath, chunks, embeddings)
  console.log(embeddings)
})();
