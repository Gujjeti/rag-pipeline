import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

const collectionName = "people";
const { collections } = await client.getCollections();

if (!collections.some(({ name }) => name === collectionName)) {
  await client.createCollection(collectionName, {
    vectors: { size: 1536, distance: "Cosine" },
  });
}

export const StoreEmbeddings = async (filePath, chunks, embeddings) => {
  const points = chunks.map((chunk, idx) => ({
    id: idx,
    vector: embeddings[idx],
    payload: { text: chunk, filePath, paragraphIndex: idx + 1 },
  }));

  console.log(`Storing embeddings... ${points.length}`);
  await client.upsert(collectionName, { points });
};