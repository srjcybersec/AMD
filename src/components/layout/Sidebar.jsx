import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "../../constants/routes.js";

function navClassName({ isActive }) {
  return `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
    isActive
      ? "bg-[#A8FF3E]/15 text-[#A8FF3E]"
      : "text-[#F5EDD6]/80 hover:bg-[#A8FF3E]/8"
  }`;
}

export function Sidebar() {
  return (
    <aside className="hidden w-64 border-r border-[#A8FF3E]/20 bg-[#101f1b] p-4 md:block">
      <div className="mb-8">
        <p className="text-lg font-semibold text-[#A8FF3E]">Forkcast</p>
        <p className="text-xs uppercase tracking-wider text-[#F5EDD6]/60">
          Clinical Nutrition
        </p>
      </div>
      <nav className="space-y-2">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.path} to={item.path} className={navClassName}>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
