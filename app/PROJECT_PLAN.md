# Project Roadmap: Local Research Agent

This document tracks the development phases of the project.

## Phase 0: Environment Setup
- [x] Install and run [Ollama](https://ollama.com/).
- [x] Pull a model (e.g., `ollama run llama3` or `gemma4`).
- [x] Initialize a Next.js project with Tailwind CSS.
- [x] Install `ai` (Vercel AI SDK) and `ollama` packages.

## Phase 1: Real-time Streaming (WebSockets)
*Goal: Establish a persistent connection for streaming LLM responses.*
- [ ] Set up a dedicated **Node.js WebSocket Server**.
- [ ] Build a frontend client to establish and maintain a persistent connection.
- [ ] Integrate **Ollama Streaming** with the WebSocket server.
- [ ] Implement a "typing" UI that updates as tokens are received.
- [ ] **Success Metric:** You can type a message and see the response appear word-by-word over a persistent socket.

## Phase 2: Context Injection (File Handling)
*Goal: Allow the model to "see" a specific file.*
- [ ] Create a file upload/selection component.
- [ ] Implement logic to read a `.txt` or `.md` file from the local system.
- [ ] Send file content as context through the WebSocket server.
- [ ] **Success Metric:** The model can accurately summarize a file you just uploaded.

**⚠️ Limitation Note:** This will fail if the file is too large (Context Window limit).

## Phase 3: The RAG Pipeline (Vector Database)
*Goal: Handle large amounts of data using Vector Search.*
- [ ] Integrate a local Vector Database (ChromaDB or LanceDB).
- [ ] Implement **Chunking Strategy** (splitting large files into 500-word pieces).
- [ ] Generate **Embeddings** for all chunks and store them in the DB.
- [ ] Implement **Similarity Search**: Find the most relevant chunks based on the user's query.
- [ ] **Success Metric:** The model can answer questions about a folder containing 10+ files.

## Phase 4: The Agentic Layer (Tool Use)
*Goal: Make the model "do" things.*
*   [ ] Define "Tools" (e.g., `search_files`, `get_current_date`).
*   [ ] Implement the **Tool Calling** loop (Model asks for a tool $\rightarrow$ Backend runs code $\rightarrow$ Result is fed back to Model).
*   [ ] **Success Metric:** The model can autonomously decide when it needs to search the files to answer a question.
