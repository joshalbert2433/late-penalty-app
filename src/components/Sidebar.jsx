import { NavLink } from "react-router-dom";
import { Home, PlusCircle, List } from "lucide-react";

export default function Sidebar({ isOpen }) {
  const navItems = [
    { label: "Dashboard", icon: <Home size={20} />, path: "/dashboard" },
    { label: "Penalty Management", icon: <List size={20} />, path: "/penalties" },
    { label: "Assign Penalty", icon: <PlusCircle size={20} />, path: "/assign-penalty" },
    { label: "Add User", icon: <PlusCircle size={20} />, path: "/add-user" }
  ];

  return (
    <aside
      className={`fixed md:static top-0 left-0 z-50 h-full w-64 bg-white/85 backdrop-blur-xl border-r border-slate-200/70 p-4 sm:p-6 flex flex-col transition-transform duration-300 shadow-[0_20px_60px_rgba(15,23,42,0.12)] ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0`}
    >
      <div className="hidden md:block mb-10">
        <p className="text-[10px] uppercase tracking-[0.4em] text-slate-400">Late App</p>
        <h2 className="text-slate-900 text-2xl font-bold mt-2">
          Penalty Suite
        </h2>
      </div>

      <nav className="flex-1 flex flex-col space-y-2 sm:space-y-3">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-2xl cursor-pointer text-slate-700 transition-all duration-200 border border-transparent ${
                isActive
                  ? "bg-primary text-white shadow-[0_10px_20px_rgba(15,23,42,0.2)]"
                  : "hover:bg-slate-100 hover:border-slate-200"
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
