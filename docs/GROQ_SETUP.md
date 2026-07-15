# Groq API Setup

WasteGuide AI uses Groq's `llama-3.3-70b-versatile` model to classify waste
items and generate disposal guides.

**Step 1 — Create a Groq Account:** Sign up at https://console.groq.com.

**Step 2 — Generate an API Key:** Go to https://console.groq.com/keys and
create a new API key. Copy it — it's only shown once.

**Step 3 — Add the Key to Your Project:** Create a `.env` file in the
`backend/` root directory (copy `backend/.env.example`) and paste the key:

```
GROQ_API_KEY=your_copied_api_key_here
```

**Step 4 — Verify the Key is Loaded:** `app.py` loads this key automatically
at startup using `python-dotenv`:

```python
from dotenv import load_dotenv
load_dotenv()

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))
```

**Important — Never Commit Your API Key:** `.env` is already listed in
`.gitignore` to prevent exposing credentials in a public repository.

> If `GROQ_API_KEY` is not set, `/api/analyze-waste` automatically serves a
> static fallback response so the app remains usable in Demo Mode.
