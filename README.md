<p align="center">
  <img src="assets/hero-banner.png" alt="RegIQ Hero Banner" width="100%">
</p>

<h1 align="center">RegIQ</h1>
<p align="center">
  <strong>The Future of Regulatory Intelligence — Accelerated, Compliant, and Intelligent.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0--beta-blueviolet?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/Platform-Windows_%7C_Linux_%7C_macOS-000000?style=for-the-badge" alt="Platform">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
</p>

---

## 🌌 Overview

**RegIQ** is a next-generation regulatory intelligence platform designed for the modern pharmaceutical enterprise. It redefines the drug submission lifecycle by integrating **High-Fidelity 3D Visualization**, **Hierarchical Retrieval-Augmented Generation (RAG)**, and **Local-First AI** to ensure maximum compliance, data security, and operational speed.

Built for medical writers, regulatory affairs professionals, and compliance officers, RegIQ transforms the daunting task of eCTD (Electronic Common Technical Document) preparation into a seamless, intelligent workflow.

---

## 💎 Premium Features

### 🧠 Hierarchical RAG Engine
Our proprietary AI engine doesn't just "find" text; it understands the regulatory context. By chunking documents with prepended hierarchical metadata, RegIQ ensures that every generated draft is strictly aligned with the specific section's requirements.

<p align="center">
  <img src="assets/ai-drafting.png" alt="AI Drafting Visual" width="80%">
</p>

### 🧊 Immersive 3D Dashboard
Experience your data like never before. RegIQ features a state-of-the-art 3D interface where submission modules are represented as dynamic, interactive orbs. Status changes, compliance alerts, and submission progress are visualized in real-time.

<p align="center">
  <img src="assets/3d-viz.png" alt="3D Visualization" width="80%">
</p>

### ✍️ AI-CoPilot Draft Editor
A custom-built editor powered by **TipTap** and **ProseMirror** that features:
- **Live Compliance Monitoring:** Visual highlights for potential regulatory deviations.
- **Auto-Citations:** Automatic linking to the exact page and paragraph of the source guideline.
- **Local LLM Execution:** All drafting is performed locally via **Ollama**, keeping sensitive IPs secure.

---

## 🛠️ Technical Architecture

RegIQ is built on a robust, micro-service architecture designed for scalability and performance.

```mermaid
graph LR
    subgraph "Frontend Layer (React + 3D)"
        FE[Interactive Dashboard]
        Editor[AI CoPilot Editor]
    end

    subgraph "Logic & Orchestration"
        API[Express API Gateway]
        Queue[BullMQ / Redis]
    end

    subgraph "AI & Intelligence Engine"
        RAG[FastAPI RAG Pipeline]
        Embed[Ollama Embeddings]
        Gen[Llama 3.1 Inference]
    end

    subgraph "Persistence & Storage"
        Postgres[(PostgreSQL)]
        Chroma[(ChromaDB)]
        Minio[(MinIO S3)]
    end

    FE <--> API
    API <--> Queue
    Queue <--> RAG
    RAG <--> Embed
    RAG <--> Gen
    RAG <--> Chroma
    API <--> Postgres
    API <--> Minio
```

---

## 🚀 Deployment Guide

### 📂 Quick Infrastructure Spin-up
Launch the entire localized database suite with one command:
```bash
docker-compose -f docker/docker-compose.yml up -d
```

### 🧠 Local AI Model Initialization
Pull the optimized weights for the intelligence engine:
```bash
ollama pull llama3.1:8b
ollama pull nomic-embed-text
```

### 🔨 Installation Steps

1. **Clone & Setup:**
   ```bash
   git clone https://github.com/Mr-Vicky-06/Reg_IQ.git
   cd RegIQ
   ```

2. **Backend Services:**
   ```bash
   cd backend && npm install && npm run dev
   ```

3. **Frontend Experience:**
   ```bash
   cd frontend && npm install && npm run dev
   ```

4. **Intelligence Service:**
   ```bash
   cd ai-service && pip install -r requirements.txt && uvicorn app.main:app --reload
   ```

---

## 📅 Roadmap
- [ ] **Phase 1:** Multi-authority guideline crawling (ICH, FDA, EMA).
- [ ] **Phase 2:** Automated Compliance Gap Analysis.
- [ ] **Phase 3:** Multi-user collaborative review workflows.
- [ ] **Phase 4:** Direct eCTD package compilation and export.

---

<p align="center">
  <strong>Crafted for Excellence. Built for Compliance.</strong>
</p>

<p align="center">
  <a href="https://github.com/Mr-Vicky-06/Reg_IQ">View on GitHub</a> •
  <a href="mailto:vicky@example.com">Contact Support</a>
</p>
