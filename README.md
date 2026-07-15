# 🌱 WasteGuide AI — Sustainable Waste Management Assistant Using Generative AI

> **Dispose Smart. Recycle Right.**

WasteGuide AI demonstrates how generative AI can address real-world
environmental challenges. It combines intelligent waste classification,
AI-generated disposal guidance, recycling recommendations, collection-center
location services, and interactive analytics into a single civic platform —
empowering users to make informed, environmentally responsible waste
management decisions.

## ✨ Features

- **Waste Scanner** — type any item or pick one of 12 quick-select items (Plastic Bottle, Battery, Newspaper, Banana Peel, Old Charger, Glass Jar, Medicine Bottle, Aluminium Can, Cardboard Box, Mobile Phone, Paint Can, Food Wrapper) for an instant AI-generated disposal guide.
- **AI Waste Classification Engine** — Groq's `llama-3.3-70b-versatile` classifies each item into one of eight categories and returns a structured JSON guide.
- **Disposal Instruction Generator** — step-by-step recycling steps, hazard warnings, eco-friendly lifestyle suggestions, and accepted facility types.
- **Collection Center Map** — Leaflet.js + OpenStreetMap (no paid API key) with six color-coded Hyderabad facilities; select a center to view address, hours, contact, and distance.
- **Scan History Log** — searchable history of every scan, sorted by timestamp, with category chips and recyclable/hazardous tags.
- **Analytics Dashboard** — Chart.js doughnut (recyclable vs. non-recyclable vs. hazardous), 7-day scan frequency line chart, category bar chart, and four summary stat cards.
- **Firebase Authentication** — Email/Password sign-up and login, with an automatic **Demo Mode** fallback when Firebase isn't configured.

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js (Vite) + Tailwind CSS |
| Auth | Firebase Authentication |
| Backend | Flask (modular blueprints) |
| Database | Firebase Firestore |
| AI Engine | Groq API — `llama-3.3-70b-versatile` |
| Maps | Leaflet.js + OpenStreetMap |
| Charts | Chart.js / react-chartjs-2 |
| Fonts | Space Mono, DM Sans, Barlow Condensed |

## 📂 Repository Structure

```
wasteguide/
├── backend/
│   ├── routes/
│   │   ├── waste.py        # POST /api/analyze-waste
│   │   ├── history.py      # save-history, get-history, dashboard-data
│   │   └── centers.py      # GET /api/get-centers
│   ├── app.py               # Flask entrypoint
│   ├── firebase_config.py   # Firebase Admin (Auth + Firestore) init
│   ├── groq_client.py       # Groq API wrapper + static fallback
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/            # Login, Home, MapPage, History, Dashboard
│   │   ├── components/       # Navbar, ResultCard, CategoryChip, ProtectedRoute
│   │   ├── context/AuthContext.jsx
│   │   └── services/         # firebase.js, api.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.example
├── docs/
│   ├── ARCHITECTURE.md
│   ├── FIREBASE_SETUP.md
│   └── GROQ_SETUP.md
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Python 3.9+ and Node.js 18+ (with pip and npm)
- A free [Groq API key](https://console.groq.com/keys)
- (Optional) A Firebase project — see [`docs/FIREBASE_SETUP.md`](docs/FIREBASE_SETUP.md). Without it, the app runs in **Demo Mode**.

### 1. Backend — Terminal 1

```bash
cd wasteguide/backend
python -m venv venv
venv\Scripts\activate          # Windows
source venv/bin/activate       # macOS/Linux
pip install -r requirements.txt
cp .env.example .env           # then add your GROQ_API_KEY
python app.py
```

The Flask API starts on `http://localhost:5000`. Verify by visiting
`http://localhost:5000/api/health` — it should return `{ "status": "ok" }`.

### 2. Frontend — Terminal 2

```bash
cd wasteguide/frontend
npm install
cp .env.example .env
npm run dev
```

The React app starts on `http://localhost:5173`. Open it in your browser —
click **"Launch Demo Mode"** on the login page to access all features
without a Firebase account; all data is stored in backend memory for the
session.

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/analyze-waste` | Classify a waste item: `{ "item": "battery" }` |
| POST | `/api/save-history` | Save a scan record: `{ "user_id": "...", "result": {...} }` |
| GET | `/api/get-history?user_id=...` | Last 50 scan records, most recent first |
| GET | `/api/dashboard-data?user_id=...` | Aggregated stats for the Dashboard page |
| GET | `/api/get-centers?waste_type=recycling` | Collection centers, optionally filtered by type |

## 🧪 Example Scenarios

1. **Battery** → classified as Hazardous Waste with a heavy-metal hazard warning, recycling steps, and a rechargeable-battery suggestion.
2. **Plastic Bottle** → classified as Plastic Waste (recyclable), with 4 recycling steps and a reusable-bottle suggestion — auto-saved to history.
3. **Map page** → color-coded markers for recycling, e-waste, organic, and hazardous facilities across Hyderabad.
4. **Dashboard** → doughnut, 7-day line, and category bar charts built from real scan history.

## 🔭 Future Enhancements

Image-based waste recognition, real-time municipal waste management
integration, IoT-enabled smart bin connectivity, carbon footprint tracking,
multilingual support, and mobile application deployment.

## 📖 Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — system architecture and request flow
- [`docs/FIREBASE_SETUP.md`](docs/FIREBASE_SETUP.md) — Firebase project setup
- [`docs/GROQ_SETUP.md`](docs/GROQ_SETUP.md) — Groq API key setup

## 📄 License

MIT — see [LICENSE](LICENSE).
