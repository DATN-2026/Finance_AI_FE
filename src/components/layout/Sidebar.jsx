// File: src/components/layout/Sidebar.jsx
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import authService from "../../services/authService";

const navItems = [
  { label: "Dashboard", icon: "dashboard", to: "/dashboard" },
  { label: "Transactions", icon: "receipt_long", to: "/transactions" },
  { label: "Budgets", icon: "account_balance_wallet", to: "/budget" },
  { label: "Categories", icon: "category", to: "/categories" },
  { label: "Analytics", icon: "insights", to: "/reports" },
  { label: "Goals", icon: "ads_click", to: "/goals" },
  { label: "AI Assistant", icon: "smart_toy", to: "/ai-assistant" },
];

const Sidebar = ({ isOpen, onClose }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchUser = async () => {
      try {
        const userData = await authService.getCurrentUser();
        if (isMounted) setUser(userData);
      } catch (error) {
        console.error("Sidebar user fetch error:", error);
      }
    };
    fetchUser();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className={[
          "fixed inset-0 z-30 bg-slate-950/40 transition-opacity lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        onClick={onClose}
      />
      <aside
        className={[
          "fixed left-0 top-0 z-40 flex h-full w-64 flex-col bg-surface-container-low p-6 transition-transform duration-300 border-r border-outline-variant/10",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="mb-10 px-4">
          <span className="text-xl font-bold tracking-tight text-primary">The Private Vault</span>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant/60">
            Elite Asset Management
          </p>
        </div>

        <nav className="flex grow flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "scale-95 rounded-3xl bg-primary/10 font-semibold text-primary"
                    : "text-on-surface-variant hover:text-primary",
                ].join(" ")
              }
              end={item.to === "/dashboard"}
              onClick={onClose}
              to={item.to}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-outline-variant/10 pt-6">
          <NavLink
            className={({ isActive }) =>
              [
                "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors",
                isActive ? "text-primary" : "text-on-surface-variant hover:text-primary",
              ].join(" ")
            }
            onClick={onClose}
            to="/settings"
          >
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </NavLink>

          <div className="mt-4 flex items-center gap-3 px-4">
            <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-blue-100">
              <div className="flex h-full w-full items-center justify-center bg-primary/20 text-xs font-bold text-primary">
                {user?.name?.charAt(0) || "U"}
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-on-surface">{user?.name || "Guest"}</span>
              <span className="text-[10px] text-on-surface-variant capitalize">
                {user?.role || "Member"}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
