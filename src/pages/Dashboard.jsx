import { useState, useEffect, useMemo, lazy, Suspense } from "react";
import { fetchDashboard,  fetchDashboardSummary,  fetchRecentActivities} from "../api/dashboard.api.js";
import StatCard from "../components/StatCard.jsx";
import usePolling from "../hooks/usePolling.js";

const DASHBOARD_ICONS = {
  total: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),

  completed: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),

  started: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M10 8l6 4-6 4V8z" fill="currentColor" />
    </svg>
  )
};

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [recentActivities, setRecentActivities] = useState(null);
  const [showRecent, setShowRecent] = useState(false);

  // Fetch ONLY summary on mount
  useEffect(() => {
    fetchDashboardSummary(1).then(res => {
      setSummary(res);
    });
  }, []);

  // Fetch recent activity ONLY when requested
  useEffect(() => {
    if (!showRecent) return;
    fetchRecentActivities(1).then(res => {
      setRecentActivities(res);
    });
  }, [showRecent]);

  if (!summary) {
    return <p>Loading summary...</p>;
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p className="dashboard-subtitle">
          System overview and recent activity
        </p>
      </div>

      {/* Stat cards */}
      <div className="dashboard-stats">
        <StatCard title="Total Activities" value={summary.total} />
        <StatCard title="Completed" value={summary.completed} />
        <StatCard title="Started" value={summary.started} />
      </div>

      {/* Trigger lazy data fetch */}
      <button onClick={() => setShowRecent(true)}>
        Load Recent Activity
      </button>

      {showRecent && !recentActivities && (
        <p>Loading activity...</p>
      )}

      {recentActivities && (
        <div className="dashboard-card">
          <h3>Recent Activity</h3>
          <ul className="activity-list">
            {recentActivities.map((a, i) => (
              <li key={i} className="activity-item">
                <div className="activity-title">{a.title}</div>
                <div className="activity-action">{a.action}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}