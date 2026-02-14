import { useEffect, useState } from "react";
import { syncSheet, getAlerts } from "../../services/api";

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);

  const loadAlerts = async () => {
    await syncSheet(); // fetch latest Google Sheet data
    const data = await getAlerts();
    setAlerts(data);
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  return (
    <div className="mt-6 rounded-2xl p-5 bg-red-500/10 border border-red-400/30 backdrop-blur-xl">
      <h3 className="font-semibold mb-3">⚠️ Critical Alerts</h3>

      {alerts.length === 0 ? (
        <p className="text-slate-400">No alerts found</p>
      ) : (
        alerts.map((a, i) => (
          <p
            key={i}
            className={
              a.level === "CRITICAL"
                ? "text-red-300"
                : "text-yellow-300"
            }
          >
            {a.message}
          </p>
        ))
      )}

      <button
        onClick={loadAlerts}
        className="mt-4 px-3 py-2 rounded-lg bg-accent/20 border border-accent/30 hover:bg-accent/30"
      >
        🔄 Sync from Google Sheet
      </button>
    </div>
  );
}
