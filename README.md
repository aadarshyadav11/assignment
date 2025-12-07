# Auth Assignment (MERN)
React frontend + Express backend + MongoDB Atlas
Features: Signup, Login, JWT auth, protected dashboard, validations, optional n8n webhook.

## Run locally
- Backend: cp .env.example .env, fill values, npm install, npm run dev
- Frontend: set REACT_APP_API_URL in frontend/.env, npm install, npm start

## Deploy
- Deploy backend to Render/Railway/Fly
- Deploy frontend to Vercel/Netlify and set REACT_APP_API_URL to backend URL

## Endpoints
- POST /api/auth/signup
- POST /api/auth/login
- GET  /api/auth/me (protected)
