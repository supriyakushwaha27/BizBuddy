import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-56 border-r border-white/10 bg-black/20 p-5">
      <h1 className="text-2xl font-bold mb-8">
        Ops<span className="text-accent">Agent</span>
      </h1>

      <Link
        to="/"
        className="block px-3 py-2 rounded-lg hover:bg-white/10"
      >
        Dashboard
      </Link>
    </aside>
  );
}
