
# Basic RAG Project — Retrieval-Augmented Generation

A beginner-friendly implementation of Retrieval-Augmented Generation (RAG) using Node.js, TypeScript, and Qdrant Vector Database.

The objective of this project is to understand how RAG works by building a system that retrieves relevant information from a custom knowledge base and uses an LLM to generate context-aware responses.

## Tech Stack

- Node.js
- TypeScript
- Qdrant Cloud — Vector Database
- Embedding Model
- Large Language Model (LLM)
- dotenv — Environment Variable Management

## RAG Architecture

RAG consists of three major phases:

1. Indexing
2. Retrieval
3. Augmentation & Generation

### Phase 1: Indexing (Knowledge Base Preparation)

1. Create a knowledge base (`.txt`, `.md`, or `.pdf` files).
2. Load the documents using a document loader.
3. Split the documents into smaller chunks (Chunking).
4. Generate vector embeddings for each chunk using an embedding model.
5. Store the embeddings, original text chunks, and metadata in a vector database.

### Phase 2: Retrieval (Query Processing)

6. Accept a query from the user.
7. Generate a vector embedding for the user query using the same embedding model.
8. Perform a similarity search in the vector database.
9. Retrieve the most relevant chunks (Top-K results).

### Phase 3: Augmentation & Generation

10. Construct an augmented prompt containing the user query, retrieved context, and instructions.
11. Pass the augmented prompt to the LLM.
12. Generate and return the final response to the user.

## RAG Workflow Diagram

```mermaid
flowchart TD
    subgraph Indexing
        A[Knowledge Base] --> B[Document Loading]
        B --> C[Chunking]
        C --> D[Embedding Generation]
        D --> E[(Qdrant Vector Database)]
    end

    subgraph Retrieval
        F[User Query] --> G[Query Embedding]
        G --> H[Similarity Search]
        E --> H
        H --> I[Top-K Relevant Chunks]
    end

    subgraph Generation
        I --> J[Augmented Prompt]
        F --> J
        J --> K[LLM]
        K --> L[Final Response]
    end
```

## Prerequisites

Before getting started, make sure you have:

- Node.js installed
- npm installed
- Git installed
- Basic knowledge of JavaScript or TypeScript
- A Qdrant Cloud account
- An embedding model and LLM provider

## 1. Set Up Qdrant Cloud

1. Visit [Qdrant Cloud](https://cloud.qdrant.io/).
2. Create an account or sign in.
3. Create a new cluster.
4. Generate an API key.
5. Copy the cluster endpoint URL.
6. Keep the API key and cluster URL for project configuration.

## 2. Initialize the Project

Create a new project directory:

```bash
mkdir basic-rag-project
cd basic-rag-project
```

Initialize a Node.js project:

```bash
npm init -y
```

Initialize a Git repository:

```bash
git init
```

## 3. Install Dependencies

Install the Qdrant JavaScript REST client:

```bash
npm install @qdrant/js-client-rest
```

Install dotenv to manage environment variables:

```bash
npm install dotenv
```

Install TypeScript, Node.js types, and tsx as development dependencies:

```bash
npm install -D typescript @types/node tsx
```

## 4. Configure TypeScript

Generate the TypeScript configuration file:

```bash
npx tsc --init
```

Update `tsconfig.json` with the following configuration:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "types": ["node"],
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## 5. Configure Environment Variables

Create a `.env` file in the root directory.

```env
QDRANT_API_KEY=your_qdrant_api_key
QDRANT_HOST=https://your-cluster-url
```

Create a `.env.example` file to provide a configuration reference without exposing credentials.

```env
QDRANT_API_KEY=
QDRANT_HOST=
```

## 6. Configure Git Ignore

Create a `.gitignore` file in the root directory.

```gitignore
node_modules/
dist/
.env
.env.*
!.env.example
*.log
.DS_Store
```

> Never commit API keys, credentials, or sensitive information to GitHub.

## 7. Connect to Qdrant Cloud

Create a file named `src/qdrant.ts`.

```typescript
import "dotenv/config";
import { QdrantClient } from "@qdrant/js-client-rest";

const url = process.env.QDRANT_HOST;
const apiKey = process.env.QDRANT_API_KEY;

if (!url || !apiKey) {
  throw new Error("Missing Qdrant environment variables");
}

export const qdrantClient = new QdrantClient({
  url,
  apiKey,
});
```

## 8. Test the Qdrant Connection

Create a file named `src/index.ts`.

```typescript
import { qdrantClient } from "./qdrant.js";

async function main() {
  try {
    const result = await qdrantClient.getCollections();

    console.log("Successfully connected to Qdrant Cloud");
    console.log("Collections:", result.collections);
  } catch (error) {
    console.error("Qdrant connection failed:", error);
    process.exitCode = 1;
  }
}

main();
```

Run the project:

```bash
npx tsx src/index.ts
```

Expected output for a new cluster:

```text
Successfully connected to Qdrant Cloud
Collections: []
```

## 9. Configure npm Scripts

Add the following scripts to `package.json`:

```json
"scripts": {
  "dev": "tsx src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js"
}
```

Run in development mode:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the compiled project:

```bash
npm start
```

## Project Structure

Proposed project structure as the RAG implementation grows:

```text
basic-rag-project/
├── knowledge-base/
│   ├── document-1.txt
│   └── document-2.md
├── src/
│   ├── index.ts
│   ├── qdrant.ts
│   ├── loader.ts
│   ├── chunking.ts
│   ├── embeddings.ts
│   ├── indexing.ts
│   ├── retrieval.ts
│   └── generation.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Implementation Roadmap

### Stage 1: Project Setup

- [ ] Create Qdrant Cloud account
- [ ] Create Qdrant cluster
- [ ] Initialize Node.js project
- [ ] Configure TypeScript
- [ ] Configure environment variables
- [ ] Connect to Qdrant Cloud
- [ ] Verify database connection

### Stage 2: Indexing

- [ ] Create knowledge base
- [ ] Implement document loading
- [ ] Implement chunking
- [ ] Configure embedding model
- [ ] Generate document embeddings
- [ ] Create Qdrant collection
- [ ] Store embeddings and metadata

### Stage 3: Retrieval

- [ ] Accept user query
- [ ] Generate query embedding
- [ ] Implement vector similarity search
- [ ] Retrieve Top-K relevant chunks

### Stage 4: Augmentation & Generation

- [ ] Configure LLM
- [ ] Construct augmented prompt
- [ ] Pass retrieved context to the LLM
- [ ] Generate final response
- [ ] Test end-to-end RAG pipeline

## Key Concepts

| Concept | Description |
|---|---|
| Knowledge Base | Collection of documents used as an information source |
| Document Loading | Reading and extracting content from documents |
| Chunking | Splitting documents into smaller, meaningful sections |
| Embedding | Numerical vector representation of text |
| Vector Database | Database designed to store and search vectors |
| Collection | A group of vector points in Qdrant |
| Payload | Original text and metadata associated with a vector |
| Similarity Search | Finding vectors relevant to a query |
| Top-K | Number of relevant results to retrieve |
| Augmentation | Adding retrieved context to the LLM prompt |
| Generation | Producing a response using the LLM |

## Important Considerations

- Use the same embedding model for document and query embeddings.
- The Qdrant collection vector dimension must match the embedding model's output dimension.
- Select an appropriate chunk size and chunk overlap.
- Store original text and metadata alongside embeddings.
- Avoid exposing API keys in source code.
- Instruct the LLM to avoid unsupported answers when retrieved context is insufficient.

## Learning Outcomes

By completing this project, you will understand:

- How RAG works internally
- Document loading and chunking strategies
- Embedding generation
- Vector database operations
- Semantic search and information retrieval
- Prompt augmentation
- LLM-based response generation
- Building an end-to-end RAG pipeline

## Resources

- [Qdrant Documentation](https://qdrant.tech/documentation/)
- [Qdrant JavaScript Client](https://github.com/qdrant/qdrant-js)
- [Qdrant Cloud](https://cloud.qdrant.io/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)
