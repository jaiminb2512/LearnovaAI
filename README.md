# LearnovaAI 🚀

**LearnovaAI** is a premium, intelligent learning platform that transforms your syllabus into an interactive, personalized educational journey. Powered by advanced AI, it doesn't just explain concepts—it searches the web for the latest information and provides concise, automated summaries to help you learn faster and smarter.

---

## ✨ Features

- 📚 **Syllabus-Based Learning**: Upload your syllabus (PDF, Text or URL) and let LearnovaAI structure a custom curriculum for you.
- 🌐 **Real-time Web Search**: Integrated internet search capability to supplement your syllabus with the most up-to-date resources and real-world examples.
- 📝 **Auto-Summarization**: Instantly condense long chapters, research papers, or articles into bite-sized, digestible notes.
- 🤖 **AI Tutor**: A context-aware tutor that understands your specific syllabus and answers questions with precision.
- 🎨 **Premium UI/UX**: A stunning, modern interface with smooth animations and dark mode support for late-night study sessions.

---

## 🏗️ Architecture Overview

The system follows a modern **RAG (Retrieval-Augmented Generation)** architecture integrated with live search capabilities.

```mermaid
graph TD
    User([User]) --> Frontend[Next.js Frontend]
    Frontend --> API[API Layer - Next.js/Node.js]
    API --> AI_Orchestrator{AI Orchestrator}
    AI_Orchestrator --> Syllabus_Engine[Syllabus Parser & Vector Store]
    AI_Orchestrator --> Search_Agent[Web Search Agent]
    AI_Orchestrator --> LLM[LLM - GPT-4o / Claude 3.5]
    
    Syllabus_Engine --> PDF_Parse(PDF/Text Parser)
    Syllabus_Engine --> VectorDB[(Vector DB - Supabase/Pinecone)]
    
    Search_Agent --> Brave_Search(Internet Search API)
    
    LLM --> Response[Final Answer + Summary]
    Response --> Frontend
```

## 🗺️ Roadmap
- [ ] Initial UI/UX Design
- [ ] Syllabus Upload & Parsing System
- [ ] Vector Embedding Integration
- [ ] Internet Search Tool Integration
- [ ] Automated Note-Taking & Summarization
- [ ] User Authentication & Progress Saving

---
