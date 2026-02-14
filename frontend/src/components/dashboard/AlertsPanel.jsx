export default function AlertsPanel() {
  return (
    <div className="mt-6 rounded-2xl p-5 bg-red-500/10 border border-red-400/30 backdrop-blur-xl">
      <h3 className="font-semibold mb-3">⚠️ Critical Alerts</h3>
      <p className="text-red-300">Low stock: Bread (2 days left)</p>
      <p className="text-yellow-300">Supplier payment due tomorrow</p>
    </div>
  );
}
