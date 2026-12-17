# HabitTracker

A modern habit tracker with daily logging, streaks, weekly insights, and AI-powered summaries.

## Quick start

### 1) Prerequisites
- Node.js 18+
- MongoDB running locally on port 27017

If MongoDB is not running, start it first.

### 2) Backend
Set `GEMINI_API_KEY` in `backend/.env` to a Google AI Studio API key to enable personalized Gemini recommendations in Insights. `GEMINI_MODEL` is optional and defaults to `gemini-3.5-flash-lite`.

```bash
cd backend
npm install
npm start
```

The backend will run on http://localhost:8000.

### 3) Frontend
In a second terminal:
```bash
cd client
npm install
npm run dev
```

The frontend will run on http://localhost:5173.

## Test account
You can sign in immediately with:
- Email: demo@habittracker.com
- Password: demo1234

## App features
- Create and manage habits
- Mark habits complete for the day
- View weekly and monthly insights
- Track streaks and completion rates
- Explore AI-generated summaries and reports

## API base URL
- Frontend expects the backend at http://localhost:8000
- The app uses /api for requests

## Troubleshooting
- If the backend says the port is busy, stop the old process and restart it.
- If login fails, make sure MongoDB is running and the demo account exists.
- If the frontend cannot reach the backend, confirm the backend is running on port 8000.
