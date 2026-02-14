const stats = [
  { title: "Inventory Items", value: "1280" },
  { title: "Pending Payments", value: "₹24k" },
  { title: "Active Staff", value: "12" },
  { title: "Risk Score", value: "Medium" },
];

export default function StatsCards() {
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
