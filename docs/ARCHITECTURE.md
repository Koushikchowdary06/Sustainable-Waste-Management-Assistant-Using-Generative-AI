# Technical Architecture

## Request Flow (Scan)

```
React Frontend
      │  Axios HTTP POST /api/analyze-waste
      ▼
Flask Route Handler (routes/waste.py)
      │
      ▼
Groq API — llama-3.3-70b-versatile
      │  Structured JSON Response
      ▼
React Result Card
      │  (auto) POST /api/save-history
      ▼
Firebase Firestore (waste_logs/{logId})
```

## Components

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React.js (Vite) + Tailwind CSS | Scanner, Map, History, Dashboard pages |
| Auth | Firebase Authentication (Email/Password) | User sign-up / login, with Demo Mode fallback |
| Backend API | Flask (modular blueprints) | `/api/analyze-waste`, `/api/save-history`, `/api/get-history`, `/api/dashboard-data`, `/api/get-centers` |
| AI Engine | Groq API — `llama-3.3-70b-versatile` | Waste classification + structured disposal guide (temperature 0.3, max_tokens 800) |
| Database | Firebase Firestore | `users/{userId}`, `waste_logs/{logId}` |
| Maps | Leaflet.js + OpenStreetMap | Collection center map, no paid API key required |
| Charts | Chart.js (react-chartjs-2) | Doughnut, 7-day line, and category bar charts |

## Backend Route Files

- `routes/waste.py` — `POST /api/analyze-waste`: constructs the Groq prompt, calls the model, strips markdown fences, parses and validates JSON, returns the structured guide (or a static fallback if the API is unavailable).
- `routes/history.py` — `POST /api/save-history`, `GET /api/get-history`, `GET /api/dashboard-data`: Firestore read/write and analytics aggregation.
- `routes/centers.py` — `GET /api/get-centers`: static Hyderabad collection-center data, filtered by waste type and sorted by `distance_km`.
- `firebase_config.py` — initializes Firebase Admin (Auth + Firestore), with an automatic in-memory fallback when no service account key is present.
- `groq_client.py` — Groq API wrapper, structured prompt, and static fallback response.

## AI Response Schema

```json
{
  "item": "string",
  "category": "Organic Waste | Plastic Waste | Paper Waste | Glass Waste | Metal Waste | E-waste | Hazardous Waste | General Waste",
  "category_icon": "emoji",
  "is_recyclable": true,
  "is_hazardous": false,
  "is_reusable": false,
  "disposal_instructions": "2-3 sentences",
  "recycling_steps": ["step 1", "step 2", "step 3", "step 4"],
  "hazard_warning": "string or null",
  "eco_suggestions": ["tip 1", "tip 2", "tip 3"],
  "accepted_at": ["facility type 1", "facility type 2", "facility type 3"]
}
```

## Application Flow

```
Home Page
  └─ User Enters Waste Item (or Quick-Select)
       └─ Flask Calls Groq AI
            └─ Result Card Displayed
                 ├─ History Saved to Firestore
                 ├─ Dashboard Stats Updated
                 └─ Map Shows Nearest Centers
```

## Ports (local development)

- Flask backend: `http://localhost:5000`
- Vite frontend: `http://localhost:5173`
