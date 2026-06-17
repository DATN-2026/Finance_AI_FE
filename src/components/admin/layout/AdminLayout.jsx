import { useLayoutEffect, useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import authService from "../../../services/authService";
import { showConfirm } from "../../../utils/confirm";
import { useTheme } from "../../../context/ThemeContext";

const adminNavItems = [
  { icon: "monitoring", label: "Dashboard", to: "/admin/dashboard" },
  { icon: "manage_accounts", label: "Users", to: "/admin/users" },
  { icon: "category", label: "Categories", to: "/admin/categories" },
  { icon: "psychology", label: "AI Monitoring", to: "/admin/ai-monitoring" },
];

const AdminLayout = () => {
  const location = useLocation();
  const { setForcedTheme } = useTheme();

  useEffect(() => {
    // Force light mode for Admin to avoid global dark classes messing up hardcoded dark UI
    setForcedTheme("light");
    return () => setForcedTheme(null);
  }, [setForcedTheme]);

  const handleLogout = () => {
    showConfirm({
      title: "Logout Confirmation",
      message: "Are you sure you want to sign out of the Admin Console?",
      confirmText: "Logout",
      confirmButtonColor: "#dc2626",
      onConfirm: async () => {
        await authService.logout();
      },
    });
  };

  useLayoutEffect(() => {
    const htmlElement = document.documentElement;
    const previousScrollBehavior = htmlElement.style.scrollBehavior;

    htmlElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);

    return () => {
      htmlElement.style.scrollBehavior = previousScrollBehavior;
    };
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#080d1b] text-slate-100">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10rem] top-[-10rem] h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute bottom-[-12rem] right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent_34%)]" />
      </div>

      <aside className="fixed left-0 top-0 z-40 hidden h-full w-72 border-r border-white/5 bg-[#0a0f1d]/80 p-6 backdrop-blur-3xl lg:flex lg:flex-col shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/40 to-emerald-900/20 p-6 shadow-xl">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-500/20 blur-2xl" />
          <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-emerald-500/20 blur-2xl" />

          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] ring-1 ring-white/20">
            <span className="material-symbols-outlined text-[28px]">admin_panel_settings</span>
          </div>
          <p className="relative mt-6 text-[10px] font-black uppercase tracking-[0.4em] text-blue-300/80">
            System Admin
          </p>
          <h1 className="relative mt-1 text-2xl font-black tracking-tight text-white drop-shadow-md">
            Vault<span className="text-blue-400">AI</span>
          </h1>
        </div>

        <nav className="mt-10 flex flex-1 flex-col gap-2">
          <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Main Menu
          </div>
          {adminNavItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                [
                  "group relative flex items-center gap-4 rounded-2xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ease-out overflow-hidden",
                  isActive
                    ? "bg-gradient-to-r from-blue-600/20 to-indigo-600/5 text-blue-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] border border-blue-500/20"
                    : "border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200 hover:border-white/5",
                ].join(" ")
              }
              key={item.to}
              to={item.to}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                  )}
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-300 ${isActive ? "bg-blue-500/20 text-blue-400" : "bg-slate-800/50 text-slate-400 group-hover:bg-slate-700/50 group-hover:text-slate-300 group-hover:scale-110"}`}
                  >
                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                  </div>
                  <span className={`tracking-wide ${isActive ? "font-bold" : ""}`}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6">
          <div className="group relative flex cursor-pointer items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:bg-white/[0.04] hover:border-white/10">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 text-white ring-2 ring-white/10 transition-all group-hover:ring-blue-500/50">
              <span className="material-symbols-outlined text-[18px]">person</span>
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                Admin
              </p>
              <p className="truncate text-xs text-slate-400">admin@gmail.com</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500/10 text-rose-400 transition-all hover:bg-rose-500 hover:text-white hover:shadow-[0_0_15px_rgba(244,63,94,0.5)]"
            >
              <span className="material-symbols-outlined text-[16px]">logout</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="relative z-10 min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-white/5 bg-[#0a0f1d]/80 px-4 py-4 backdrop-blur-3xl lg:hidden shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30">
                <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-blue-400">
                  System Admin
                </p>
                <h1 className="text-base font-black text-white">VaultAI</h1>
              </div>
            </div>
          </div>
          <nav className="mt-5 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {adminNavItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  [
                    "flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-300 border",
                    isActive
                      ? "bg-gradient-to-r from-blue-600/20 to-indigo-600/10 text-blue-400 border-blue-500/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                      : "border-white/5 bg-white/[0.02] text-slate-400 hover:bg-white/[0.06] hover:text-white",
                  ].join(" ")
                }
                key={item.to}
                to={item.to}
              >
                <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="admin-route-enter" key={location.pathname}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
