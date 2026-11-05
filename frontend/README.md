# 🌐 BhashaSetu AI (भाषा सेतु) - Frontend

> **An AI-Powered Vernacular Pedagogy and Real-Time Translation Platform for Mother-Tongue-Based Foundational Education**  
> *Capstone Project: React + Vite + Tailwind CSS (Client) | MERN + Flask + LangChain (Backend & GenAI)*

---

## 📖 About the Project

In multilingual nations like India, foundational and primary school children often struggle when classroom instruction is delivered in a language different from the one they speak at home. This language barrier directly impacts comprehension, participation, confidence, and overall educational outcomes.

**BhashaSetu AI** addresses this challenge by combining:
1. **Vernacular Pedagogy Engine**: Moves beyond literal word-for-word translation to culturally rooted, age-graded explanations (e.g. using local analogies like village banyan trees, earthen pots, or monsoons).
2. **Interactive AI Storytelling Mode**: Transforms STEM and social science concepts into serialized folklore narratives with synchronized Indic Text-to-Speech (TTS).
3. **Automated AI Quizzes & Formative Assessment**: Instant gamified feedback and empathetic error explanations in regional languages.
4. **Teacher Toolkit & Lesson Planner**: Saves educators 60+ minutes daily with structured 40-minute bilingual lesson plans, low-cost activities, and printable worksheets.
5. **Speech & Audio Mode for Early Learners**: Supports voice input for teachers and spoken audio stories for children who understand spoken language before learning to read.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18+ (tested on Node v24)
- **npm**: v9+

### 2. Run the Development Server
```bash
# Navigate to the frontend directory
cd C:\Users\prabh\.gemini\antigravity\scratch\bhashasetu-frontend

# Install dependencies (if not already done)
npm install

# Start the Vite local development server
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 🧩 Architectural Overview (Capstone Stack)

```
[ BhashaSetu React 19 + Vite Frontend ]
                │
                ▼ (REST API / JWT Auth)
[ Node.js + Express.js API Gateway (MERN) ]
        │                       │
        ▼                       ▼ (LangChain Proxy)
[ MongoDB Atlas ]       [ Python Flask Microservice ]
(Student Progress,              │
 Classrooms & Badges)           ▼ (LCEL Chains & Prompts)
                        [ LangChain + Indic LLMs / Gemini ]
                                │
                                ▼
                        [ Bhashini Speech API (STT / Indic TTS) ]
```

---

## 🌟 Key Homepage Features Included
- **Dynamic Multilingual Headline Ticker**: Instant vernacular rotation across Hindi, Tamil, Telugu, Marathi, Bengali, and English.
- **Hero Concept Adapter Widget**: Live side-by-side comparison between dense textbook English and culturally adapted vernacular explanations.
- **Interactive 6-Step Learning Cycle**: Visual roadmap detailing Teacher Input ➔ AI Understanding ➔ Vernacular Adaptation ➔ Story-Based Learning ➔ Quiz & Assessment ➔ Progress Tracking.
- **Live Hands-On Sandbox**:
  - *Storytelling Mode*: Chapter-by-chapter reader with Web Speech / Indic audio synthesis.
  - *Vernacular Quiz*: Instant scoring, feedback badges, and regional explanations.
  - *Teacher Lesson Studio*: Structured bilingual lesson plans with downloadable activity guides.
- **System Design Section**: Interactive breakdown of the MERN + Flask + LangChain technical architecture with sample Python LCEL code.
