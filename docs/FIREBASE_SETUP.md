# Firebase Setup

Before development begins, configure Firebase to provide cloud authentication
and database services for the WasteGuide AI application.

**Step 1 — Create a Firebase Project:** Visit https://console.firebase.google.com
and create a new project named `WasteGuideAI`.

**Step 2 — Enable Firebase Authentication:** Navigate to Build → Authentication →
Sign-in method and enable Email/Password authentication.

**Step 3 — Enable Firestore Database:** Navigate to Build → Firestore Database
and create a database in test mode. The following collections are created
automatically by the application:

- `users/{userId}` — stores name, email, and account information
- `waste_logs/{logId}` — stores waste item, category, AI response, recyclable
  flag, hazardous flag, timestamp, and date

**Step 4 — Download Service Account Key:** Go to Project Settings → Service
Accounts → Generate New Private Key. Download the JSON file, rename it
`serviceAccountKey.json`, and place it in the `backend/` folder.

**Step 5 — Configure Frontend Firebase SDK:** Go to Project Settings → Your
Apps → Add Web App. Copy the Firebase config values into `frontend/.env`
(see `frontend/.env.example`).

**Step 6 — Secure Credentials:** Store all credentials in environment
variable files. Never expose API keys or service account files in public
repositories — both `.env` and `serviceAccountKey.json` are already excluded
via `.gitignore`.

> If Firebase is not configured, the application automatically runs in
> **Demo Mode**: authentication is skipped and all scan data is stored in
> backend memory for the session.
