export default function RecommendationBox() {
  return (
    <div className="card-ui mt-4 border-accent/30 bg-accent/10">
      <h3 className="font-semibold mb-2">🧠 AI Recommendations</h3>
      <ul className="space-y-1 text-slate-200">
        <li>• Reorder items marked CRITICAL immediately.</li>
        <li>• Monitor warning-level inventory daily.</li>
        <li>• Sync Google Sheet after updates.</li>
      </ul>
    </div>
  );
}
