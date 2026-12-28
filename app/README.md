# Local Research Agent

A full-stack web application that allows users to chat with a local Large Language Model (LLM) while retrieving context from a local directory of files (RAG).

## 🎯 Goals
- **Real-time Streaming:** Implement a UI that streams tokens from the LLM as they are generated via persistent WebSockets.
- **Contextual Awareness:** Use Retrieval-Augmented Generation (RAG) to allow the model to "read" local files.
- **Agentic Behavior:** Enable the model to use "Tools" (e.g., searching files, summarizing chunks).

## 🛠 Tech Stack
- **LLM Runner:** [Ollama](https://ollama.com/) (Running Llama 3 or Mistral)
- **AI Orchestration:** Vercel AI SDK
- **Vector Database:** ChromaDB or LanceDB (Local)
- **Frontend:** Next.js, Tailwind CSS
- **Real-time Layer:** Node.js WebSocket Server (for persistent streaming)

## 🏗 Architecture Overview
1.  **Frontend:** React-based chat interface.
2.  **Backend (Next.js):** Handles UI rendering, authentication, and metadata.
3.  **WebSocket Server (Node.js):** A dedicated server to manage persistent connections, handle token streaming from Ollama, and manage the state of the chat session.
4.  **RAG Pipeline:**
    - File Ingestion $\rightarrow$ Chunking $\rightarrow$ Embedding $\rightarrow$ Vector Storage.
    - Query $\rightarrow$ Vector Search $\rightarrow$ Context Injection $\rightarrow$ LLM Generation.
