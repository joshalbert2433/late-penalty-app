import { useState } from "react";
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
        {/* Header */}
        <header className="flex justify-between items-center bg-white/80 backdrop-blur-lg p-4 border-b border-slate-200/70 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
          
          {/* Mobile toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden bg-primary/20 text-primary p-2 rounded-lg hover:bg-primary/30 transition"
          >
            {sidebarOpen ? "Close" : "Menu"}
          </button>

          {/* Title */}
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.35em] text-slate-400">Workspace</span>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="btn-3d text-white px-4 py-2 rounded-lg font-bold"
          >
            Logout
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),_rgba(15,23,42,0)_40%)] bg-bg">
          {children}
        </main>
      </div>
    </div>
  );
}
