import { useState } from "react";
import { Menu } from "lucide-react";
import { supabase } from "../supabaseClient";

export default function Header({ onToggleSidebar }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

    const handleLogout = async () => {
    await supabase.auth.signOut();
  };


  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shadow-sm">
      {/* Left: Mobile Hamburger */}
      <div className="flex items-center gap-4">
        <button className="md:hidden text-primary" onClick={onToggleSidebar}>
          <Menu size={24} />
        </button>
        <h1 className="text-text font-semibold hidden md:block">
          Late Penalty Dashboard
        </h1>
      </div>

      {/* Right: User Avatar / Menu */}
      <div className="relative">
        <div
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-card font-bold cursor-pointer"
          onClick={() => setUserMenuOpen(!userMenuOpen)}
        >
          A
        </div>

        {userMenuOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-card text-text rounded-lg shadow-lg z-50 border border-border">
            <button className="block w-full text-left px-4 py-2 hover:bg-primary hover:text-card rounded-t-lg">
              Profile
            </button>
            <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:opacity-90"
            >
            Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
