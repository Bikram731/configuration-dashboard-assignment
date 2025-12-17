# Configuration Dashboard Assignment

A Full-Stack MERN application designed to securely fetch, visualize, and manage system configuration matrices. Built with a focus on clean architecture, performance, and modern UI/UX.

## 🚀 Key Features

* **Cyberpunk Matrix UI:** A responsive, glassmorphism-based grid visualization with hover states and coordinate tooltips.
* **Robust Backend:** Implements strict **MVC Architecture** with separated routes, controllers, and services.
* **Security First:** Protected with **Zod Validation**, **Helmet** (headers), **CORS**, and **Rate Limiting**.
* **Developer Experience:** Includes **Swagger UI** for API documentation and **Dockerfiles** for containerized deployment.
* **Data Portability:** "Export to JSON" feature allows users to download configuration snapshots.

## 🛠️ Tech Stack

* **Frontend:** React (Vite), Tailwind CSS, Lucide React, Axios
* **Backend:** Node.js, Express.js, MongoDB (Mongoose)
* **Validation:** Zod (Schema validation)
* **Documentation:** Swagger/OpenAPI 3.0

## ⚙️ Setup & Installation

### Prerequisites
* Node.js (v16+)
* MongoDB (Local or Atlas URL)

### 1. Backend Setup
```bash
cd Backend
npm install
# Create a .env file in the Backend root with:
# MONGO_URI=your_mongodb_connection_string
# PORT=8080
npm run dev