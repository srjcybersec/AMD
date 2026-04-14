# Forkcast

Forkcast is a production-ready AI-powered Food & Health web app built with React + Vite + Tailwind CSS, Firebase, and Google Gemini.

## Features

- AI food scanning with webcam capture and Gemini Vision analysis.
- Dashboard with daily health score, streak tracking, and AI smart nudge.
- Insights page with Recharts visualizations and AI behavior interpretation.
- Food log CRUD backed by Firestore with AI meal swap suggestions.
- Profile page with BMI, BMR (Mifflin-St Jeor), and macro targets.
- Journal image uploads/grid powered by Firebase Storage.
- Responsive shell with desktop sidebar and mobile bottom navigation.

## Architecture

The app follows modular folder boundaries:

`src/pages` route-level modules  
`src/components` presentational and layout components  
`src/services` external integrations (Firebase, Gemini, APIs)  
`src/context` global auth state  
`src/hooks` custom reusable logic  
`src/utils` pure business logic and sanitization  
`src/constants` route and theme constants

## Stack

- React (Vite)
- Tailwind CSS
- Firebase: Auth, Firestore, Storage, Messaging (FCM), App Check
- Gemini API (`gemini-1.5-flash`)
- Recharts
- Jest + React Testing Library
- Docker + Nginx for Cloud Run

## Local Setup

1. Install Node 20.19+ (tested on 20.20.2).
2. Install dependencies:
   - `npm install`
3. Create `.env` from `.env.example` and fill values.
4. Start dev server:
   - `npm run dev`

## Testing

- Run unit tests:
  - `npm test`

## Build

- Build production bundle:
  - `npm run build`

## Cloud Run Deployment

### Option A: Local Docker

1. Build image:
   - `docker build -t forkcast .`
2. Run container:
   - `docker run -p 8080:8080 forkcast`

### Option B: Google Cloud Build + Cloud Run

1. Enable APIs: Cloud Build, Artifact Registry, Cloud Run.
2. Submit build:
   - `gcloud builds submit --config cloudbuild.yaml`
3. Configure runtime environment variables on Cloud Run:
   - `VITE_FIREBASE_*`
   - `VITE_GEMINI_API_KEY`
   - `VITE_FIREBASE_APP_CHECK_SITE_KEY`
   - `VITE_FIREBASE_VAPID_KEY`

## Security Notes

- No secrets are hardcoded; all sensitive config is environment-driven.
- Firestore and Storage rules isolate each user's data by `request.auth.uid`.
- User inputs are sanitized using DOMPurify before persistence.
- App is stateless in runtime; persistence lives in Firebase.
