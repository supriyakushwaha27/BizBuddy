export default function ActivityTimeline({ activities = [] }) {
  return (
    <div className="card-ui mt-6">
      <h3 className="font-semibold mb-3">📈 Activity Timeline</h3>

      {activities.length === 0 ? (
        <p className="text-slate-400">No activity yet</p>
      ) : (
        activities.map((a, i) => (
          <p key={i} className="text-slate-300">
            {a.text}
          </p>
        ))
      )}
    </div>
  );
}
