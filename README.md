# ContentAI Studio

An AI-powered content creation platform built with React, Node.js, and Google Gemini API.

## Tech Stack

- **Frontend**: React 18 (Vite) + Tailwind CSS + React Router
- **Backend**: Node.js + Express.js
- **Database**: MongoDB Atlas + Mongoose
- **AI**: Google Gemini 1.5 Flash
- **Auth**: JWT (access + refresh tokens) + bcrypt

## Quick Start

### 1. Clone and setup

```bash
cd content-studio
```

### 2. Configure Backend

```bash
cd backend
cp .env.example .env   # then fill in your values
npm install
```

Edit `backend/.env`:
```
MONGODB_URI=mongodb+srv://...your-atlas-uri...
GEMINI_API_KEY=your-gemini-key
JWT_ACCESS_SECRET=any-long-random-string
JWT_REFRESH_SECRET=another-long-random-string
```

### 3. Configure Frontend

```bash
cd frontend
npm install
```

### 4. Run

In two terminals:

```bash
# Terminal 1 — backend
cd backend && npm run dev

# Terminal 2 — frontend
cd frontend && npm run dev
```

Open http://localhost:5173

## Features

- **Content Generator** — LinkedIn posts, Instagram captions, Twitter posts, Facebook posts, blog articles
- **Campaign Generator** — Full 7-day campaigns with 35+ content pieces per campaign
- **Multi-language** — English, Hindi, Bengali, Tamil, Telugu and more
- **5 Tones** — Professional, Casual, Marketing, Friendly, Funny
- **History** — Search, filter, save, favorite, delete all generated content
- **PDF Export** — Export any content or campaign to PDF
- **Dark SaaS UI** — Glassmorphism cards, gradient buttons, smooth animations

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET  /api/auth/me`
- `PUT  /api/auth/profile`

### Content
- `POST /api/content/generate`
- `GET  /api/content/history`
- `GET  /api/content/stats`
- `PATCH /api/content/:id`
- `DELETE /api/content/:id`

### Campaign
- `POST /api/campaign/generate`
- `GET  /api/campaign/history`
- `GET  /api/campaign/:id`
- `DELETE /api/campaign/:id`

## Deployment

- **Backend**: Render (set env vars in dashboard)
- **Frontend**: Vercel (set `VITE_API_URL` if not using same-domain proxy)
- **Database**: MongoDB Atlas (free M0 cluster)

## Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com)
2. Click "Get API Key"
3. Copy and paste into `backend/.env`
