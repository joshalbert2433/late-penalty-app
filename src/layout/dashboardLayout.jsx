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
        <header className="flex justify-between items-center bg-card p-4 border-b border-border shadow-sm">
          
          {/* Mobile toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden bg-primary/20 text-primary p-2 rounded-lg hover:bg-primary/30 transition"
          >
            {sidebarOpen ? "Close" : "Menu"}
          </button>

          {/* Title */}
          <h1 className="text-2xl font-bold text-primary">
            Dashboard
          </h1>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
          >
            Logout
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6 bg-bg">
          {children}
        </main>
      </div>
    </div>
  );
}
