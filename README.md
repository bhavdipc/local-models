# Local Research Agent

A full-stack web application that allows users to chat with a local Large Language Model (LLM) while retrieving context from a local directory of files (RAG).

## 🎯 Goals
- **Real-time Streaming:** Implement a UI that streams tokens from the LLM as they are generated.
- **Contextual Awareness:** Use Retrieval-Augmented Generation (RAG) to allow the model to "read" local files.
- **Agentic Behavior:** Enable the model to use "Tools" (e.g., searching files, summarizing chunks).

## 🛠 Tech Stack
- **LLM Runner:** [Ollama](https://ollama.com/) (Running Llama 3 or Mistral)
- **Frontend/Backend:** Next.js (App Router), Tailwind CSS
- **AI Orchestration:** Vercel AI SDK
- **Vector Database:** ChromaDB or LanceDB (Local)
- **Deployment:** Localhost (Development)

## 🏗 Architecture Overview
1. **Frontend:** React-based chat interface.
2. **Backend:** Next.js Route Handlers to manage streaming and file system access.
3. **RAG Pipeline:**
   - File Ingestion $\rightarrow$ Chunking $\rightarrow$ Embedding $\rightarrow$ Vector Storage.
   - Query $\rightarrow$ Vector Search $\rightarrow$ Context Injection $\rightarrow$ LLM Generation.
