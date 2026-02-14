export default function Topbar() {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <h2 className="text-lg font-semibold">Smart Operations Dashboard</h2>

      <button className="px-4 py-2 rounded-lg bg-accent/20 border border-accent/30 hover:bg-accent/30 transition">
        + Add Data
      </button>
    </header>
  );
}
