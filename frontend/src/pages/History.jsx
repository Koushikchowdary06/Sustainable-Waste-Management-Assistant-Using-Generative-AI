import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getHistory } from "../services/api.js";
import CategoryChip from "../components/CategoryChip.jsx";

export default function History() {
  const { userId } = useAuth();
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistory(userId)
      .then(setLogs)
      .finally(() => setLoading(false));
  }, [userId]);

  const filtered = logs.filter((l) => {
    const q = search.toLowerCase();
    return (
      (l.item_name || "").toLowerCase().includes(q) ||
      (l.category || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-condensed font-bold text-2xl mb-1">Scan History</h1>
      <p className="text-muted text-sm font-mono mb-4">
        Every item you've scanned, most recent first.
      </p>

      <input
        type="text"
        placeholder="Search by item name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-2.5 rounded-lg bg-surface border border-border text-white text-sm mb-5 focus:outline-none focus:border-accent"
      />

      {loading && <p className="text-muted font-mono text-sm">Loading history...</p>}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-16 text-muted font-mono text-sm border border-dashed border-border rounded-xl">
          {logs.length === 0
            ? "No scans yet — head to the Scanner to analyze your first item."
            : "No results match your search."}
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((log) => (
          <div
            key={log.log_id}
            className="bg-surface border border-border rounded-lg p-4 flex items-center justify-between gap-3 flex-wrap"
          >
            <div>
              <p className="font-semibold capitalize">{log.item_name}</p>
              <p className="text-xs text-muted font-mono mt-1">
                {new Date(log.timestamp).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <CategoryChip category={log.category} icon={log.category_icon} />
              {log.is_recyclable && (
                <span className="px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/40 text-[10px] font-mono uppercase">
                  Recyclable
                </span>
              )}
              {log.is_hazardous && (
                <span className="px-2 py-0.5 rounded-full bg-hazardous/15 text-hazardous border border-hazardous/40 text-[10px] font-mono uppercase">
                  Hazardous
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
