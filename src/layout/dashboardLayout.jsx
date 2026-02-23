import { useState } from "react";
import { Menu, LogOut } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { supabase } from "../supabaseClient";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="flex h-screen bg-bg text-text">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? "md:ml-0" : "md:ml-0"
        }`}
      >
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        {/* Header */}
        <header className="flex items-center justify-between bg-white/80 backdrop-blur-lg p-3 sm:p-4 border-b border-slate-200/70 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
          
          {/* Mobile toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden btn-ghost p-2 rounded-lg"
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          >
            <Menu size={20} />
          </button>

          {/* Title */}
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.35em] text-slate-400">Workspace</span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Dashboard</h1>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="btn-3d text-white p-2 rounded-lg font-bold"
            aria-label="Logout"
          >
            <LogOut size={18} />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),_rgba(15,23,42,0)_40%)] bg-bg">
          {children}
        </main>
      </div>
    </div>
  );
}
