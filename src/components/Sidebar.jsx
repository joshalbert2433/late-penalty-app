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
      className={`fixed md:static top-0 left-0 h-full bg-card border-r border-border p-6 flex flex-col transition-all duration-300 ${
        isOpen ? "w-64" : "w-0 overflow-hidden"
      }`}
    >
      <h2 className="text-primary text-2xl font-bold mb-10 hidden md:block">
        LatePenaltyApp
      </h2>

      <nav className="flex-1 flex flex-col space-y-3">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl cursor-pointer text-text transition-all duration-200 ${
                isActive
                  ? "bg-primary text-card"
                  : "hover:bg-primary hover:text-card"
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
