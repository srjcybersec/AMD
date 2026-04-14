import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar.jsx";
import { BottomNav } from "./BottomNav.jsx";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-[#0D1F1A] text-[#F5EDD6]">
      <div className="mx-auto flex max-w-7xl">
        <Sidebar />
        <main className="w-full px-4 pb-24 pt-6 md:px-8 md:pb-8">
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
