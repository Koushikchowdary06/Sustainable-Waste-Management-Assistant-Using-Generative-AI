import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { analyzeWaste, saveHistory } from "../services/api.js";
import ResultCard from "../components/ResultCard.jsx";

const QUICK_SELECT_ITEMS = [
  { label: "Plastic Bottle", icon: "🧴" },
  { label: "Battery", icon: "🔋" },
  { label: "Newspaper", icon: "📰" },
  { label: "Banana Peel", icon: "🍌" },
  { label: "Old Charger", icon: "🔌" },
  { label: "Glass Jar", icon: "🫙" },
  { label: "Medicine Bottle", icon: "💊" },
  { label: "Aluminium Can", icon: "🥫" },
  { label: "Cardboard Box", icon: "📦" },
  { label: "Mobile Phone", icon: "📱" },
  { label: "Paint Can", icon: "🎨" },
  { label: "Food Wrapper", icon: "🍬" },
];

const STATUS_MESSAGES = [
  "Scanning waste database...",
  "Consulting Llama 3.3 70B...",
  "Analyzing disposal options...",
  "Generating recycling guide...",
];

export default function Home() {
  const { userId } = useAuth();
  const navigate = useNavigate();

  const [itemName, setItemName] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [source, setSource] = useState(null);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (loading) {
      setStatusIndex(0);
      intervalRef.current = setInterval(() => {
        setStatusIndex((i) => (i + 1) % STATUS_MESSAGES.length);
      }, 1100);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => intervalRef.current && clearInterval(intervalRef.current);
  }, [loading]);

  const runScan = async (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { result: aiResult, source: aiSource } = await analyzeWaste(trimmed);
      setResult(aiResult);
      setSource(aiSource);

      // Auto-save to history
      await saveHistory(userId, aiResult);
      sessionStorage.setItem("lastScan", JSON.stringify(aiResult));
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Something went wrong while analyzing this item. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runScan(itemName);
  };

  const handleQuickSelect = (label) => {
    setItemName(label);
    runScan(label);
  };

  const goToMap = () => navigate("/map");

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center mb-8">
        <h1 className="font-condensed font-bold text-3xl sm:text-4xl">
          Dispose Smart. <span className="text-accent">Recycle Right.</span>
        </h1>
        <p className="text-muted mt-2 font-mono text-sm">
          Type a waste item or pick a quick-select below to get an instant AI disposal guide.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
        <input
          type="text"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          placeholder="e.g. old battery, plastic bottle..."
          className="flex-1 px-4 py-3 rounded-lg bg-surface border border-border text-white text-sm focus:outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-lg bg-accent text-panel font-bold text-sm disabled:opacity-50"
        >
          {loading ? "Scanning..." : "SCAN"}
        </button>
      </form>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-6">
        {QUICK_SELECT_ITEMS.map((q) => (
          <button
            key={q.label}
            onClick={() => handleQuickSelect(q.label)}
            disabled={loading}
            className="flex flex-col items-center gap-1 px-2 py-3 rounded-lg bg-surface border border-border hover:border-accent/50 text-xs font-mono text-muted hover:text-white transition disabled:opacity-50"
          >
            <span className="text-lg">{q.icon}</span>
            {q.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="flex items-center gap-3 text-accent font-mono text-sm mb-4">
          <span className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:-0.3s]" />
            <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:-0.15s]" />
            <span className="w-2 h-2 rounded-full bg-accent animate-bounce" />
          </span>
          {STATUS_MESSAGES[statusIndex]}
        </div>
      )}

      {error && (
        <div className="bg-danger/10 border border-danger/40 text-red-300 rounded-lg px-4 py-3 text-sm mb-4">
          {error}
        </div>
      )}

      <ResultCard result={result} source={source} />

      {result && (
        <button
          onClick={goToMap}
          className="mt-6 w-full py-3 rounded-lg bg-surface2 border border-accent/40 text-accent font-bold text-sm hover:bg-accent/10"
        >
          📍 Find Collection Centers
        </button>
      )}
    </div>
  );
}
