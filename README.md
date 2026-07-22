# OmniTask AI — Enterprise Offline AI Productivity Ecosystem

OmniTask AI is a production-ready, enterprise-grade, modern AI-powered To-Do & Productivity Platform designed to run **100% offline** on your local machine using **Ollama** and **ChromaDB RAG**.

---

## ⚡ 1-LINE QUICK START (Run Entire App in 1 Command)

### 🍎 For macOS / Linux (Terminal)
Run this single command from the project root directory:

```bash
chmod +x start.sh && ./start.sh
```
*Or direct single-line command:*
```bash
(cd backend && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt && python -m app.main) & (cd frontend && npm install && npm run dev)
```

---

### 🪟 For Windows PowerShell
Run this single command from the project root directory in PowerShell:

```powershell
.\start.ps1
```
*Or direct single-line command:*
```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; if (-not (Test-Path venv)) { python -m venv venv }; .\venv\Scripts\Activate.ps1; pip install -r requirements.txt; python -m app.main"; cd frontend; npm install; npm run dev
```

---

## 🌟 Core Features

- **100% Private & Offline**: Zero external cloud APIs (No OpenAI, Gemini, Claude, Firebase, Supabase, Auth0).
- **Local AI Engine**: Powered by local **Ollama** supporting Llama 3, DeepSeek R1, Mistral, Phi-3, Gemma, Qwen.
- **RAG Knowledge Base**: Upload PDFs, TXT, or MD documents into ChromaDB vector store for instant semantic Q&A.
- **Eisenhower Matrix & Kanban**: Categorize work into Urgent/Important quadrants and drag-and-drop sprint boards.
- **Focus & Ambient Synthesizer**: Pomodoro & Deep Work timer with Web Audio API soundscapes (Rain, Ocean, Forest, Birds).
- **Gamification & Analytics**: Earn XP, level up, unlock badges, track streaks, and monitor burnout risk.
- **Smart Notes & Diagrams**: Markdown editor with live Mermaid graph visualization.
- **Dual OS Support**: Works seamlessly on both **macOS** and **Windows**.

---

## 🛠️ Prerequisites

1. **Node.js**: v18+ ([Download Node.js](https://nodejs.org/))
2. **Python**: 3.10+ ([Download Python](https://www.python.org/))
3. **Ollama**: Local AI runner ([Download Ollama](https://ollama.com/))

---

## 🚀 Step 1: Install & Pull Ollama Models (Optional)

In your terminal or command prompt:

```bash
# Start Ollama service
ollama serve

# Pull your preferred local model
ollama pull llama3
ollama pull deepseek-r1
```

*(Note: The platform features an intelligent local fallback heuristic engine, so it remains fully operational even before Ollama models are pulled!)*

---

## 💻 Manual Step-by-Step Execution (Alternative)

### 🍎 macOS (Two Terminal Windows)

**Terminal 1 (Backend):**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m app.main
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
npm run dev
```

---

### 🪟 Windows (Two PowerShell Windows)

**PowerShell 1 (Backend):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m app.main
```

**PowerShell 2 (Frontend):**
```powershell
cd frontend
npm install
npm run dev
```

---

## 📁 Architecture Overview

```
to-do app/
├── start.sh                  # macOS/Linux 1-line launcher
├── start.ps1                 # Windows PowerShell 1-line launcher
├── package.json              # Root script manager
├── backend/                  # Python FastAPI Server (Port 8000)
│   ├── app/
│   │   ├── config.py         # JWT & Ollama Configs
│   │   ├── database.py       # SQLite engine setup
│   │   ├── models.py         # SQLAlchemy Data Models
│   │   ├── schemas.py        # Pydantic Schemas
│   │   ├── services/         # Ollama, RAG, OCR, Auth services
│   │   ├── routers/          # Auth, Tasks, RAG, AI, Analytics routers
│   │   └── main.py           # FastAPI entrypoint
│   └── requirements.txt
│
├── frontend/                 # React + TypeScript + Vite (Port 5173)
│   ├── src/
│   │   ├── components/       # Navbar, Sidebar, FloatingAIAssistant
│   │   ├── pages/            # Dashboard, Tasks, Kanban, Focus, RAG Knowledge, Notes, Analytics
│   │   ├── store/            # Zustand Stores (Auth, Task, Theme, AI)
│   │   ├── types/            # TypeScript data contracts
│   │   └── App.tsx           # Router & Layout setup
│   └── package.json
│
└── README.md
```

---

## 📜 License
MIT License. 100% Free & Open Source. Built for complete privacy and offline productivity.
