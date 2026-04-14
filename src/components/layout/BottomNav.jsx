import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "../../constants/routes.js";

function itemClassName({ isActive }) {
  return `flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] ${
    isActive ? "text-[#A8FF3E]" : "text-[#F5EDD6]/70"
  }`;
}

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-[#A8FF3E]/20 bg-[#101f1b]/95 md:hidden">
      <div className="mx-auto flex max-w-4xl">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.path} to={item.path} className={itemClassName}>
            <span className="text-xs">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
