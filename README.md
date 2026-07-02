# Hi, I'm Puneeth V 👋

Backend-focused developer | B.Tech CSE student at PES University

I like building systems that actually run end-to-end — from database schema to API to the thing a user taps on their screen. Most of my recent work has been around agentic AI, real-time systems, and full-stack product builds.

---

## 🚀 Projects

### 🎙️ VIMA — Voice Intelligent Machine Assistant
A local-first, voice-controlled AI assistant built as a capstone/research project. VIMA listens, thinks, and talks back — with tool-calling for real tasks like contacts, email, and messaging.

- **Architecture:** Electron desktop app with a Node.js/Express orchestrator, a Python FastAPI microservice for Whisper (speech-to-text) and edge-tts (text-to-speech), and a React/TypeScript frontend
- **Real-time:** WebSocket-first communication — binary audio streaming in, generated audio streaming back out
- **LLM routing:** Hybrid local/cloud model routing (Ollama for local inference, Gemini as a cloud fallback) with automatic online/offline detection
- **Agent design:** ReAct-style orchestration, fuzzy contact resolution (Google People API + LLM disambiguation), and confirmation-gating before any destructive tool call runs
- **Data:** SQLite + Prisma for conversations, messages, and per-user settings

**GitHub:** [github.com/PuneethV333/vima-bot](https://github.com/PuneethV333/vima-bot)
**Release:** [v1.0.0](https://github.com/PuneethV333/vima-bot/releases/tag/v1.0.0)

### ⚡ VIMA CLI
A Node.js-based scaffolding tool that creates scalable frontend and backend projects with multiple variants — supporting React + Vite, Express APIs, MongoDB, Prisma, Firebase, and SQL setups.

- **Scaffolding:** Spins up production-ready project structures in seconds instead of hand-rolling boilerplate each time
- **Variants:** Mix and match frontend (React + Vite) and backend (Express) setups with your choice of database layer — MongoDB, Prisma, Firebase, or SQL
- **Published as a package:** Installable and usable directly via npm

**GitHub:** [github.com/PuneethV333/Vima-Clt-tool](https://github.com/PuneethV333/Vima-Clt-tool)
**Live:** [vima-clt-tool.vercel.app](https://vima-clt-tool.vercel.app/)
**npm:** [npmjs.com/package/vima-clt](https://www.npmjs.com/package/vima-clt)

### 🏠 Co-Living Platform
A full-stack co-living marketplace connecting tenants and property owners, built with semantic matching under the hood.

- **Frontend:** React/TypeScript, Firebase Auth, TanStack Query, Tailwind CSS
- **Backend:** Node.js, MongoDB, Redis, Qdrant (vector DB) with Google Gemini embeddings for semantic property and roommate matching
- **Features:** Multi-step onboarding for tenants and owners, property browsing and detail pages, a create-property wizard, a roommate preference survey, and an owner dashboard

**GitHub:** [github.com/PuneethV333/Co-Living](https://github.com/PuneethV333/Co-Living)
**Live:** [co-living-two.vercel.app](https://co-living-two.vercel.app/)

---

## 💼 Experience

**Backend Intern — Unified Mentor**
Worked on the Co-Living platform above, focused on the MERN stack: building out backend services, API design, and data modeling for a real production-style application.

---

## 🛠️ Skills

**Backend**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

**Frontend**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

**Databases**

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

**AI / Infra**

![Ollama](https://img.shields.io/badge/Ollama-000000?style=for-the-badge&logo=ollama&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase_Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

---

## 🎓 Education
**B.Tech in Computer Science Engineering** — PES University, Bengaluru

---

## 📫 Get in touch
Feel free to explore my repos or reach out — always happy to talk about backend architecture, agentic AI, or anything I'm building.
