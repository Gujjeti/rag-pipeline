Basic RAG Project — Step-by-Step Workflow

Phase 1: Indexing (Knowledge Base Preparation)
1. Create a knowledge base (.txt, .md, or .pdf files).
2. Load the documents using a document loader.
3. Split the documents into smaller chunks (Chunking).
4. Generate vector embeddings for each chunk using an embedding model.
5. Store the embeddings, original text chunks, and metadata in a vector database.

Phase 2: Retrieval (Query Processing)
6. Accept a query from the user.
7. Generate a vector embedding for the user query using the same embedding model.
8. Perform a similarity search in the vector database.
9. Retrieve the most relevant chunks (Top-K results).

Phase 3: Augmentation & Generation
10. Construct a prompt containing the user query, retrieved context, and instructions.
11. Pass the augmented prompt to the LLM.
12. Generate and return the final response to the user.


Setup the Qdrant account
Create clustter
Setup the project   - empty repo
npm init
Create .env file and add QDRANT_API_KEY, QDRANT_HOST here
git init and add a gitignore file
npm install @qdrant/js-cleint rest
connect to Qdrant clould
npm i -D @types/node
Add node type n tesconfig
