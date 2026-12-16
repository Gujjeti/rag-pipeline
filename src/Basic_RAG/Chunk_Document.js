
export async function ChunkDocument(text) {
  return text.trim().split('\n\n');
}