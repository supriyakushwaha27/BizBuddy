import { Link } from "react-router-dom";

export default function Sidebar() {
  const items = ["Dashboard", "Inventory", "Payments", "Settings"];

  return (
    <aside className="w-56 border-r border-white/10 bg-black/20 backdrop-blur-xl p-5">
      <h1 className="text-2xl font-bold mb-8">
        Ops<span className="text-accent">Agent</span>
      </h1>

      <nav className="space-y-2 text-slate-300">
        {items.map((item) => (
          <Link
            key={item}
            to={item === "Dashboard" ? "/" : `/${item.toLowerCase()}`}
            className="block px-3 py-2 rounded-lg hover:bg-white/10 hover:text-white transition"
          >
            {item}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
