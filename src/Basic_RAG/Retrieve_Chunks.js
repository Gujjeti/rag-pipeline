

import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config"



const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});


export async function retrieveChunks(embeddings) {

    // createEmbeddings returns one vector per chunk, so unwrap the single
    // query vector before sending it to this regular-vector collection.
    const queryVector = Array.isArray(embeddings[0]) ? embeddings[0] : embeddings;

    const results = await client.query("people", {
        query: queryVector,
        with_payload: true,
        limit: 3,
    })

    
    return results
}