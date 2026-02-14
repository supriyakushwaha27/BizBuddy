import { useEffect, useState } from "react";
import { getAlerts } from "../../services/api";

export default function StatsCards() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const alerts = await getAlerts();

      const critical = alerts.filter(a => a.level === "CRITICAL").length;

      setStats([
        { title: "Inventory Items", value: alerts.length },
        { title: "Critical Alerts", value: critical },
        { title: "Safe Items", value: alerts.length - critical },
        { title: "Risk Score", value: critical > 0 ? "High" : "Low" }
      ]);
    };

    fetchData();
  }, []);

  return (
    <div className="grid md:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.title} className="card-ui hover:scale-[1.02] transition">
          <p className="text-slate-400">{s.title}</p>
          <h3 className="text-2xl font-bold mt-1">{s.value}</h3>
        </div>
      ))}
    </div>
  );
}
