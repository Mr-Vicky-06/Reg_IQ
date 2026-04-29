<p align="center">
  <img src="assets/hero-banner.png" alt="RegIQ premium regulatory intelligence command center" width="100%">
</p>

<h1 align="center">RegIQ</h1>

<p align="center">
  <strong>AI-native regulatory intelligence for faster, safer, evidence-backed pharma submissions.</strong>
</p>

<p align="center">
  <a href="https://github.com/Mr-Vicky-06/Reg_IQ">
    <img src="https://img.shields.io/badge/RegIQ-1.0.0_beta-7C3AED?style=for-the-badge" alt="RegIQ beta version">
  </a>
  <img src="https://img.shields.io/badge/AI-Hierarchical_RAG-00D4FF?style=for-the-badge" alt="Hierarchical RAG">
  <img src="https://img.shields.io/badge/LLM-Local_First-11D68B?style=for-the-badge" alt="Local first LLM">
  <img src="https://img.shields.io/badge/License-MIT-FFFFFF?style=for-the-badge" alt="MIT license">
</p>

<p align="center">
  <a href="#product-vision">Product Vision</a> |
  <a href="#premium-capabilities">Premium Capabilities</a> |
  <a href="#architecture">Architecture</a> |
  <a href="#quick-start">Quick Start</a> |
  <a href="#roadmap">Roadmap</a>
</p>

---

## Product Vision

**RegIQ** is a premium regulatory intelligence platform for pharmaceutical submission teams. It combines **hierarchical retrieval-augmented generation**, **local-first AI execution**, and **immersive 3D dossier visualization** to help medical writers, regulatory affairs teams, and compliance reviewers move from source guidance to submission-ready content with more confidence.

RegIQ is built around one principle: every AI draft should be traceable, reviewable, and grounded in the exact regulatory evidence that supports it.

<table>
  <tr>
    <td width="33%" align="center"><strong>Draft Faster</strong><br>Generate structured eCTD content from indexed guidelines and internal references.</td>
    <td width="33%" align="center"><strong>Review Smarter</strong><br>Surface compliance gaps, source citations, and reviewer-ready context.</td>
    <td width="33%" align="center"><strong>Stay Secure</strong><br>Run local model workflows with Ollama for sensitive regulatory material.</td>
  </tr>
</table>

---

## Premium Capabilities

### Hierarchical RAG Intelligence

RegIQ retrieves more than isolated chunks. It preserves document hierarchy, section context, authority metadata, and source lineage so generated content aligns with the right module, section, and compliance intent.

<p align="center">
  <img src="assets/ai-drafting.png" alt="RegIQ AI drafting workspace with citation mapping and compliance review panels" width="92%">
</p>

| Capability | What It Delivers |
| --- | --- |
| Context-aware drafting | Drafts grounded in ICH, FDA, EMA, and internal source libraries. |
| Source-linked generation | Citation trails back to retrieved regulatory evidence. |
| Compliance review layer | Highlights missing evidence, risky claims, and review blockers. |
| Local-first inference | Ollama-powered generation and embeddings for private workflows. |

### Immersive 3D Dossier Control

RegIQ turns submission modules into an interactive status map. Teams can see dossier readiness, evidence coverage, review risk, and workflow progress as a premium 3D command surface.

<p align="center">
  <img src="assets/3d-viz.png" alt="RegIQ immersive 3D dossier module dashboard with compliance status nodes" width="92%">
</p>

### AI Co-Pilot Editor

The editor is designed for regulatory writing, not generic note-taking.

- **TipTap and ProseMirror foundation** for structured document editing.
- **Live compliance cues** for sections that need stronger source support.
- **Auto-citation workflow** that connects generated claims to evidence.
- **Human approval loop** before sensitive content is finalized.

---

## Platform Highlights

| Layer | Stack |
| --- | --- |
| Frontend | React, Vite, TypeScript, Tailwind CSS, Three.js, React Three Fiber |
| Editor | TipTap, ProseMirror, compliance-aware authoring flows |
| Backend API | Node.js, Express, Prisma, Socket.io, BullMQ |
| AI service | Python, FastAPI, LangChain, LangGraph, PyMuPDF, Playwright |
| Intelligence | Ollama, Llama 3.1, nomic-embed-text, ChromaDB |
| Data layer | PostgreSQL, Redis, MongoDB, MinIO |
| Deployment | Docker Compose, local-first development workflow |

---

## Architecture

```mermaid
flowchart LR
    User["Regulatory Team"] --> UI["React + Three.js Dashboard"]
    UI --> Editor["AI Co-Pilot Editor"]
    UI --> API["Express API Gateway"]

    API --> Queue["BullMQ / Redis Jobs"]
    API --> DB["PostgreSQL + Prisma"]
    API --> ObjectStore["MinIO Source Files"]

    Queue --> AI["FastAPI Intelligence Service"]
    AI --> Parser["PDF + Guideline Parsing"]
    AI --> RAG["Hierarchical RAG Pipeline"]
    RAG --> VectorDB["ChromaDB"]
    RAG --> Ollama["Ollama Local Models"]

    Ollama --> Draft["Evidence-Backed Draft"]
    VectorDB --> Draft
    Draft --> Editor
```

---

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/Mr-Vicky-06/Reg_IQ.git
cd Reg_IQ
```

### 2. Start infrastructure

```bash
docker-compose -f docker/docker-compose.yml up -d
```

### 3. Pull local AI models

```bash
ollama pull llama3.1:8b
ollama pull nomic-embed-text
```

### 4. Run backend API

```bash
cd backend
npm install
npx prisma generate
npm run dev
```

### 5. Run frontend

```bash
cd frontend
npm install
npm run dev
```

### 6. Run AI service

```bash
cd ai-service
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

For Windows PowerShell, activate the AI service environment with:

```powershell
.\.venv\Scripts\Activate.ps1
```

---

## Repository Structure

```txt
Reg_IQ/
  frontend/       React, Tailwind, Three.js premium dashboard
  backend/        Express API, Prisma, queues, auth-ready services
  ai-service/     FastAPI RAG pipeline, parsing, local LLM workflows
  docker/         PostgreSQL, Redis, MongoDB, MinIO infrastructure
  assets/         README visuals and product presentation media
```

---

## Roadmap

| Phase | Focus | Status |
| --- | --- | --- |
| Phase 1 | Authority guideline crawling for ICH, FDA, and EMA sources | Planned |
| Phase 2 | Automated compliance gap analysis and evidence scoring | Planned |
| Phase 3 | Multi-user review, comments, and approval workflows | Planned |
| Phase 4 | Direct eCTD package compilation and export | Planned |
| Phase 5 | Enterprise audit trail and role-based sign-off | Planned |

---

## Security Principles

- Keep sensitive regulatory material inside local or approved infrastructure.
- Require source citations for AI-generated claims.
- Preserve auditability across drafts, reviews, and approvals.
- Use human-in-the-loop controls for regulated submission content.
- Avoid committing credentials, secrets, model outputs, or protected source documents.

---

<p align="center">
  <strong>RegIQ turns regulatory complexity into evidence-backed execution.</strong>
</p>

<p align="center">
  <a href="https://github.com/Mr-Vicky-06/Reg_IQ">Repository</a> |
  <a href="https://github.com/Mr-Vicky-06">Builder Profile</a>
</p>
