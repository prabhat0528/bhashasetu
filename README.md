# 🌐 BhashaSetu AI (भाषा सेतु) - Full Stack Capstone Project

> **An AI-Powered Vernacular Pedagogy and Real-Time Translation Platform for Mother-Tongue-Based Foundational Education**  
> *Stack: React 19 + Vite + Tailwind CSS (Frontend) | Flask + LangChain + Gemini Flash (GenAI Backend)*

---

## 📁 Project Structure

```
BhashaSetu/
├── backend/                  # Python Flask + LangChain + Gemini GenAI Microservice
│   ├── app.py                # REST API endpoints (/health, /api/youtube/process, /api/youtube/chat)
│   ├── .env                  # Secure Gemini API Key configuration
│   ├── requirements.txt      # Python dependencies
│   └── services/
│       ├── youtube_service.py # YouTube transcript & timestamp extraction
│       └── rag_service.py     # Gemini Flash RAG & Indic pedagogy chains
│
└── frontend/                 # React 19 + Vite + Tailwind CSS Multi-Page Client
    ├── src/
    │   ├── pages/            # Home, StoryStudio, QuizArena, YouTubeRAG, TeacherPlanner, Analytics, Architecture
    │   ├── components/       # Navbar, Hero, AudioPedagogy, LearningCycle, Footer
    │   └── data/             # Educational mock datasets and presets
    ├── package.json
    └── vite.config.js
```

---

## 🚀 How to Run the Project in VS Code

### Step 1: Open the `BhashaSetu` Folder in VS Code
In VS Code, click **File ➔ Open Folder...** and select:
> **`C:\Users\prabh\.gemini\antigravity\scratch\BhashaSetu`**

Both `backend/` and `frontend/` will be visible side-by-side in your VS Code explorer!

---

### Step 2: Start the Backend (Terminal 1)
Open a terminal in VS Code (Ctrl + \`) and run:

```powershell
cd backend
python app.py
```
*Backend runs on: `http://localhost:5000`*

---

### Step 3: Start the Frontend (Terminal 2)
Open a second terminal in VS Code and run:

```powershell
cd frontend
npm run dev
```
*Frontend runs on: `http://localhost:5173`*

---

## 🌟 Features Available
- **`/`**: Home Page with live concept adapter preview, 6-step learning cycle, and feature launcher hub.
- **`/youtube-rag`**: YouTube Vernacular RAG (Input URL, choose mother tongue, generate lesson, and ask follow-up questions).
- **`/stories`**: AI Storytelling Studio with Web Speech audio narration and scene illustrations.
- **`/quiz`**: Formative Vernacular Assessment Arena with gamified streaks and scores.
- **`/lesson-planner`**: Teacher Toolkit & 40-minute bilingual lesson generator.
- **`/progress`**: Progress tracking & teacher analytics dashboard.
- **`/architecture`**: Capstone system architecture specifications.
