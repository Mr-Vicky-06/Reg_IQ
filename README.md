# RegIQ — AI Regulatory Intelligence Platform 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Tech Stack: React + Three.js + Node.js + Python + Ollama](https://img.shields.io/badge/Tech_Stack-React_%7C_Node.js_%7C_Python_%7C_Ollama-8a2be2)](https://github.com/Mr-Vicky-06/Reg_IQ)

**RegIQ** is an industry-grade, AI-powered regulatory intelligence platform designed to streamline the complex process of pharmaceutical drug submissions (NDA/BLA/MAA). By leveraging advanced RAG (Retrieval-Augmented Generation) and 3D data visualization, RegIQ helps biotech companies prepare compliant dossiers faster and with higher accuracy.

---

## ✨ Key Features

### 🏛️ 1. Intelligent Regulatory Drafting (RAG-Driven)
- **Context-Aware Drafting:** Generate eCTD module content grounded in real FDA/EMA/ICH guidelines.
- **Hierarchical RAG:** Proprietary chunking logic that prepends section hierarchy to every embedding for ultra-precise retrieval.
- **Source Verification:** Every AI-generated claim includes clickable citation tags back to the original regulatory source.

### 🎨 2. Immersive Apple-Style Interface
- **3D Visualization:** Real-time 3D DNA Helix and Module Status Orbs powered by **Three.js** and **React Three Fiber**.
- **Glassmorphism Design:** A premium, dark-mode UI with sleek transitions and Apple-inspired aesthetics.
- **TipTap AI Editor:** A custom Prosemirror-based editor with integrated AI co-pilot and live compliance highlighting.

### 🛡️ 3. Enterprise Compliance & Security
- **Audit Trail:** 21 CFR Part 11 compliant append-only versioning for all dossier edits.
- **Local-First AI:** Powered by **Ollama**, ensuring your sensitive drug data never leaves your infrastructure.
- **Digital Sign-off:** Role-based electronic approval workflows for medical writers and reviewers.

---

## 🛠️ Technology Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Three.js, R3F, Zustand |
| **Backend API** | Node.js, Express, Prisma, BullMQ, Socket.io |
| **AI Service** | Python, FastAPI, LangChain, Playwright, PyMuPDF |
| **Vector DB** | ChromaDB |
| **Infrastructure** | Docker, PostgreSQL, Redis, MongoDB, MinIO |
| **LLM Engine** | Ollama (Llama 3.1 & Nomic Embed) |

---

## 🏗️ System Architecture

```mermaid
graph TD
    User((User)) -->|React + Three.js| FE[Frontend Interface]
    FE -->|Express API| BE[Backend Server]
    BE -->|Job Queue| Redis[Redis / BullMQ]
    Redis -->|Process Job| AIS[Python AI Service]
    AIS -->|RAG Query| CDB[(ChromaDB)]
    AIS -->|Prompt| OL[Ollama Local LLM]
    AIS -->|S3 Storage| MIN[MinIO PDF Store]
    BE -->|Persistence| DB[(PostgreSQL)]
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Docker & Docker Compose](https://www.docker.com/products/docker-desktop)
- [Ollama](https://ollama.com/)
- Node.js (v18+) & Python (v3.10+)

### 2. Infrastructure Setup
Spin up the database and storage services:
```bash
docker-compose -f docker/docker-compose.yml up -d
```

### 3. Model Setup
Pull the required models for Ollama:
```bash
ollama pull llama3.1:8b
ollama pull nomic-embed-text
```

### 4. Application Setup

**Backend:**
```bash
cd backend
npm install
npx prisma db push
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**AI Service:**
```bash
cd ai-service
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

---

## 📊 Data Collection Pipeline
To seed the regulatory corpus, run the automated crawler:
```bash
python ai-service/data_pipeline/run_pipeline.py --authority all
```

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for the **Google Deepmind Advanced Agentic Coding Hackathon 2026**.
