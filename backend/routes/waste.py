"""
routes/waste.py — POST /api/analyze-waste

Constructs the Groq prompt, calls llama-3.3-70b-versatile, and returns the
structured JSON waste classification + disposal guide. Falls back to a
static response if the Groq API is unavailable.
"""
from flask import Blueprint, request, jsonify
from groq_client import analyze_waste_item, static_fallback

waste_bp = Blueprint("waste", __name__)


@waste_bp.route("/analyze-waste", methods=["POST"])
def analyze_waste():
    payload = request.get_json(silent=True) or {}
    item_name = (payload.get("item") or "").strip()

    # --- Input validation ---
    if not isinstance(item_name, str) or not item_name:
        return jsonify({"error": "Waste item name must be a non-empty string."}), 400

    try:
        result = analyze_waste_item(item_name)
        source = "groq_ai"
    except RuntimeError:
        # GROQ_API_KEY not configured -> serve static fallback (Demo Mode)
        result = static_fallback(item_name)
        source = "static_fallback"
    except Exception as e:
        print("Groq Error:", repr(e))
        raise

    return jsonify({"result": result, "source": source}), 200
