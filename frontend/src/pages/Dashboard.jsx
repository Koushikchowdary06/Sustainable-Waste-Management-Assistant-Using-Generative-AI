import { useEffect, useState } from "react";
import { Doughnut, Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  LineElement,
  BarElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { useAuth } from "../context/AuthContext.jsx";
import { getDashboardData } from "../services/api.js";

ChartJS.register(ArcElement, LineElement, BarElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

const CHART_TEXT_COLOR = "#9fb3a8";

function StatCard({ label, value }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 text-center">
      <div className="text-2xl font-bold text-accent font-condensed">{value}</div>
      <div className="text-muted text-xs font-mono mt-1">{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const { userId } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    getDashboardData(userId).then(setData);
  }, [userId]);

  if (!data) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 text-muted font-mono text-sm">
        Loading dashboard...
      </div>
    );
  }

  const { summary, doughnut, category_breakdown, weekly_trend } = data;
  const hasData = summary.total_items_scanned > 0;

  const doughnutData = {
    labels: ["Recyclable", "Non-Recyclable", "Hazardous"],
    datasets: [
      {
        data: [doughnut.recyclable, doughnut.non_recyclable, doughnut.hazardous],
        backgroundColor: ["#2ecc71", "#9fb3a8", "#e74c3c"],
        borderWidth: 0,
      },
    ],
  };

  const lineData = {
    labels: weekly_trend.labels.map((d) => d.slice(5)),
    datasets: [
      {
        label: "Items Scanned",
        data: weekly_trend.counts,
        borderColor: "#2ecc71",
        backgroundColor: "#2ecc7133",
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const categoryLabels = Object.keys(category_breakdown);
  const barData = {
    labels: categoryLabels,
    datasets: [
      {
        label: "Items",
        data: categoryLabels.map((k) => category_breakdown[k]),
        backgroundColor: "#9b59b6",
        borderRadius: 4,
      },
    ],
  };

  const commonOptions = {
    plugins: { legend: { labels: { color: CHART_TEXT_COLOR } } },
    scales: {
      x: { ticks: { color: CHART_TEXT_COLOR }, grid: { color: "#243029" } },
      y: { ticks: { color: CHART_TEXT_COLOR }, grid: { color: "#243029" } },
    },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-condensed font-bold text-2xl mb-1">Eco Dashboard</h1>
      <p className="text-muted text-sm font-mono mb-6">
        Your waste scanning habits at a glance.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Scanned" value={summary.total_items_scanned} />
        <StatCard label="Recyclable" value={summary.recyclable_count} />
        <StatCard label="Recycle Rate" value={`${summary.recycle_rate_percent}%`} />
        <StatCard label="Hazardous" value={summary.hazardous_item_count} />
      </div>

      {!hasData ? (
        <div className="text-center py-16 text-muted font-mono text-sm border border-dashed border-border rounded-xl">
          No scan data yet — your charts will appear here after your first scan.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-surface border border-border rounded-xl p-4">
            <h3 className="text-muted font-mono text-xs uppercase mb-3">Recyclable vs Non-Recyclable vs Hazardous</h3>
            <Doughnut data={doughnutData} options={{ plugins: { legend: { labels: { color: CHART_TEXT_COLOR } } } }} />
          </div>
          <div className="bg-surface border border-border rounded-xl p-4">
            <h3 className="text-muted font-mono text-xs uppercase mb-3">7-Day Scan Frequency</h3>
            <Line data={lineData} options={commonOptions} />
          </div>
          <div className="bg-surface border border-border rounded-xl p-4 sm:col-span-2">
            <h3 className="text-muted font-mono text-xs uppercase mb-3">Items by Waste Category</h3>
            <Bar data={barData} options={commonOptions} />
          </div>
        </div>
      )}
    </div>
  );
}
