# Agent Mira Real Estate Platform (Case Study)

Welcome to the **Agent Mira Real Estate Platform**, a high-performance, microservices-based application designed to revolutionize property search and AI-driven valuation.

---

## 🔗 Live Demo Links

- **Frontend (UI)**: [https://project-case-study-divya-pals-projects.vercel.app](https://project-case-study-divya-pals-projects.vercel.app)
- **Core API (Backend)**: [https://real-estate-api-3tv9.onrender.com](https://real-estate-api-3tv9.onrender.com)
- **ML Engine (AI)**: [https://real-estate-ml-k3pg.onrender.com](https://real-estate-ml-k3pg.onrender.com)

---

## 🧠 Approach & Methodology

### 1. Hybrid Microservices Architecture
The platform is built as a distributed system to handle specialized tasks efficiently:
- **Node.js/Express Core API**: Handles heavy I/O tasks like database management, search indexing, and real-time messaging.
- **Python/FastAPI ML Engine**: Specifically dedicated to computational tasks and running the proprietary pickle-based price prediction models.

### 2. Modern Tech Stack
- **Frontend**: React 19 + Vite for ultra-fast performance, Styled with Tailwind CSS 4.0 for a premium, glassmorphic UI.
- **State Management**: **Zustand** (lightweight alternative to Redux) and **TanStack Query** for efficient server-state caching.
- **Database**: **MongoDB Atlas** for flexible, document-based property data.

---

## 🚀 Key Features

- **AI-Powered Valuation**: Real-time property price prediction using machine learning.
- **Smart Natural Language Search**: A chatbot-like search interface that understands bedroom counts, city names, and price ranges.
- **Side-by-Side Comparison**: Professional "VS" mode comparison tool for detailed property analysis.
- **Live Data Aggregation**: Automated seeding from JSON data sources into a cloud-hosted MongoDB cluster.

---

## 🛠️ Challenges & Solutions

### Challenge 1: Distributed Communication
Connecting two different backends (Node.js and Python) to one frontend while maintaining security.
- **Solution**: Implemented a unified configuration layer in the frontend and enabled CORS across all services to allow secure cross-origin communication in the cloud.

### Challenge 2: Cloud Deployment of ML Models
Hosting Python-based ML models often results in large build sizes and dependency conflicts.
- **Solution**: Used Render's specialized Python environment with `uvicorn` to optimize the FastAPI server startup and implemented a "cold-start" mitigation strategy for the free tier.

---

## 📂 Project Structure

```
/
├── frontend/           # React + Vite (Zustand, Tailwind 4)
├── services/
│   ├── core-api/       # Node.js + Express + MongoDB Atlas
│   └── ml-engine/      # Python + FastAPI + ML Models (Pickle)
└── README.md           # Documentation
```

---

## 🛠️ Local Development (Quick Start)

1. **Clone the Repo:** `git clone https://github.com/DivyaPal502/Project_case_study`
2. **Backend (Node):** `cd services/core-api && npm install && npm run dev`
3. **ML Engine (Python):** `cd services/ml-engine && pip install -r requirements.txt && uvicorn main:app`
4. **Frontend:** `cd frontend && npm install && npm run dev`

