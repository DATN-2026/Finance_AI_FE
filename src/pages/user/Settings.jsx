// File: src/pages/user/Settings.jsx
import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import authService from "../../services/authService";
import userService from "../../services/userService";
import { showConfirm } from "../../utils/confirm";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";

/* ── Inline SVG icons ────────────────────────────────────────────────── */
const IcoSun = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
const IcoMoon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
);
const IcoMonitor = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </svg>
);
const IcoCamera = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);
const IcoKey = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="7.5" cy="15.5" r="5.5" />
    <path d="m21 2-9.6 9.6M15.5 7.5l3 3" />
  </svg>
);
const IcoCheck = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IcoLogout = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  </svg>
);


/* ── Section header ──────────────────────────────────────────────────── */
const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-lg font-bold tracking-tight text-on-surface">{title}</h2>
    {subtitle && <p className="mt-0.5 text-sm text-on-surface-variant">{subtitle}</p>}
  </div>
);

/* ── Theme card data ─────────────────────────────────────────────────── */
const THEMES = [
  {
    value: "light",
    label: "Light",
    icon: <IcoSun />,
    desc: "Clean white background",
    preview: { bg: "#f8fafc", accent: "#0058be" },
  },
  {
    value: "dark",
    label: "Dark",
    icon: <IcoMoon />,
    desc: "Easy on the eyes",
    preview: { bg: "#1c1e2a", accent: "#adc6ff" },
  },
  {
    value: "system",
    label: "System",
    icon: <IcoMonitor />,
    desc: "Match your device",
    preview: {
      bg: "linear-gradient(135deg,#f8fafc 50%,#1c1e2a 50%)",
      accent: "#8b9de0",
    },
  },
];

/* ════════════════════════════════════════════════════════════════════ */
const Settings = () => {
  const { theme, setTheme } = useTheme();
  const [saved, setSaved] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "" });

  // Password state
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ newPassword: "", confirmPassword: "" });
  const [passSaveStatus, setPassSaveStatus] = useState("idle");
  const [passError, setPassError] = useState("");

  useEffect(() => {
    let isMounted = true;
    const fetchUser = async () => {
      try {
        const userData = await authService.getCurrentUser();
        if (isMounted) {
          setUser(userData);
          setFormData({ name: userData.name, email: userData.email });
        }
      } catch (error) {
        console.error("Settings user fetch error:", error);
      }
    };
    fetchUser();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSave = async () => {
    if (!user) return;
    try {
      await userService.updateUser(user.id, {
        name: formData.name,
        email: formData.email
      });
      setUser((prev) => ({ ...prev, name: formData.name, email: formData.email }));
      setSaved(true);
      showToast.success("Profile updated successfully");
      setTimeout(() => setSaved(false), 2200);
    } catch (error) {
      console.error("Failed to update user details:", error);
      showToast.error(parseError(error, "Failed to update profile"));
    }
  };

  const handlePasswordSave = async () => {
    setPassError("");
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPassError("Passwords do not match");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPassError("Password must be at least 6 characters");
      return;
    }
    
    setPassSaveStatus("saving");
    try {
      await userService.updateUser(user.id, {
        password: passwordForm.newPassword,
      });
      setPassSaveStatus("saved");
      showToast.success("Password changed successfully");
      setTimeout(() => {
        setIsChangingPassword(false);
        setPasswordForm({ newPassword: "", confirmPassword: "" });
        setPassSaveStatus("idle");
      }, 1500);
    } catch (error) {
      console.error("Failed to update password:", error);
      const errorMsg = parseError(error, "Failed to update password");
      showToast.error(errorMsg);
      setPassError(errorMsg);
      setPassSaveStatus("error");
    }
  };

  const handleLogout = () => {
    showConfirm({
      title: "Logout Confirmation",
      message: "Are you sure you want to sign out of your account?\nYour session will be ended securely.",
      confirmText: "Logout",
      confirmButtonColor: "#dc2626",
      onConfirm: async () => {
        await authService.logout();
      },
    });
  };

  return (
    <div className="space-y-6 pb-24">
      {/* ── Page header ── */}
      <section className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-bold text-on-surface">Settings</h1>
          <p className="mt-1 text-on-surface-variant">
            Manage your account, appearance, and security preferences.
          </p>
        </div>
      </section>

      {/* ════════════ SECTION: Account ════════════ */}
      <section className="rounded-[1.5rem] border border-outline-variant/10 bg-surface-container-lowest p-6 shadow-ambient sm:p-8">
        <SectionHeader title="Account" subtitle="Your personal information" />

        <div className="mb-6 flex items-center gap-4">
          <div className="relative shrink-0">
            <div
              className="flex h-16 w-16 select-none items-center justify-center rounded-full text-2xl font-bold text-white"
              style={{ background: "linear-gradient(135deg,#0058be,#4080f0)" }}
            >
              {user?.name?.charAt(0) || "U"}
            </div>
            <button
              title="Change photo"
              className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow transition-opacity hover:opacity-80"
            >
              <IcoCamera />
            </button>
          </div>
          <div>
            <p className="font-semibold text-on-surface">{user?.name || "User"}</p>
            <p className="text-sm text-on-surface-variant">{user?.email || "No email"}</p>
          </div>
        </div>

        <div className="mb-6 h-px bg-outline-variant/10" />

        <div className="grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-xl border-2 border-transparent bg-surface-container-low px-4 py-3 text-sm text-on-surface outline-none transition-all duration-150 focus:border-primary/40"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-xl border-2 border-transparent bg-surface-container-low px-4 py-3 text-sm text-on-surface outline-none transition-all duration-150 focus:border-primary/40"
            />
          </div>
        </div>
      </section>

      {/* ════════════ SECTION: Appearance ════════════ */}
      <section className="rounded-[1.5rem] border border-outline-variant/10 bg-surface-container-lowest p-6 shadow-ambient sm:p-8">
        <SectionHeader title="Appearance" subtitle="Choose how the app looks for you" />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {THEMES.map(({ value, label, icon, desc, preview }) => {
            const active = theme === value;
            return (
              <button
                key={value}
                onClick={() => setTheme(value)}
                className={[
                  "relative flex flex-col items-center gap-3 rounded-xl border-2 p-4 text-center transition-all duration-200",
                  active
                    ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                    : "border-transparent bg-surface-container-low hover:bg-surface-container-high",
                ].join(" ")}
              >
                <div
                  className="h-12 w-full rounded-lg border border-black/5 dark:border-white/5"
                  style={{ background: preview.bg }}
                >
                  <div
                    className="flex h-full items-center justify-center"
                    style={{ color: preview.accent }}
                  >
                    {icon}
                  </div>
                </div>

                <div className="w-full">
                  <p
                    className={[
                      "text-sm font-semibold",
                      active ? "text-primary" : "text-on-surface",
                    ].join(" ")}
                  >
                    {label}
                  </p>
                  <p className="mt-0.5 text-xs leading-tight text-on-surface-variant">{desc}</p>
                </div>

                {active && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                    <IcoCheck />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ════════════ SECTION: Security & Danger ════════════ */}
      <section className="rounded-[1.5rem] border border-outline-variant/10 bg-surface-container-lowest p-6 shadow-ambient sm:p-8">
        <SectionHeader title="Security & Account" subtitle="Manage your access and session" />

        <div className="space-y-4">
          <div className={`overflow-hidden rounded-xl border transition-colors ${isChangingPassword ? "border-primary/30 bg-surface-container-lowest shadow-sm" : "border-outline-variant/10 bg-surface-container-low"}`}>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <IcoKey />
                </span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">Change Password</p>
                  <p className="text-xs text-on-surface-variant">Secure your account</p>
                </div>
              </div>
              {!isChangingPassword && (
                <button 
                  onClick={() => setIsChangingPassword(true)}
                  className="rounded-lg bg-surface-container-high px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-highest"
                >
                  Update
                </button>
              )}
            </div>
            
            {/* Expanded section */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isChangingPassword ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-outline-variant/10 bg-surface-container-lowest p-5">
                  <div className="space-y-4">
                    <div className="relative">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.newPassword}
                        onChange={(e) => {
                          setPasswordForm({ ...passwordForm, newPassword: e.target.value });
                          setPassError("");
                        }}
                        className="w-full rounded-xl border-2 border-transparent bg-surface-container-low px-4 py-3 text-sm text-on-surface outline-none transition-all duration-150 focus:border-primary/40"
                        placeholder="••••••••"
                      />
                    </div>
                    
                    <div className="relative">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.confirmPassword}
                        onChange={(e) => {
                          setPasswordForm({ ...passwordForm, confirmPassword: e.target.value });
                          setPassError("");
                        }}
                        className="w-full rounded-xl border-2 border-transparent bg-surface-container-low px-4 py-3 text-sm text-on-surface outline-none transition-all duration-150 focus:border-primary/40"
                        placeholder="••••••••"
                      />
                    </div>

                    {passError && (
                      <p className="text-xs font-medium text-red-500">{passError}</p>
                    )}

                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button 
                        onClick={() => {
                          setIsChangingPassword(false);
                          setPasswordForm({ newPassword: "", confirmPassword: "" });
                          setPassError("");
                        }}
                        className="rounded-xl px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-high"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handlePasswordSave}
                        disabled={passSaveStatus === "saving" || passSaveStatus === "saved"}
                        className="flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold text-white transition-all disabled:opacity-70"
                        style={{
                          background: passSaveStatus === "saved" ? "#22c55e" : "linear-gradient(135deg,#0058be,#4080f0)"
                        }}
                      >
                        {passSaveStatus === "saving" ? "Saving..." : passSaveStatus === "saved" ? <><IcoCheck /> Saved!</> : "Save Password"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-red-500/10 bg-red-500/5 p-4 transition-colors hover:bg-red-500/10">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
                <IcoLogout />
              </span>
              <div>
                <p className="text-sm font-semibold text-red-600">Session Logout</p>
                <p className="text-xs text-red-500/70">Securely sign out of your account</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-red-600 active:scale-95"
            >
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* ════════════ Save / Cancel ════════════ */}
      <div className="flex items-center justify-end gap-3 pb-4">
        <button className="rounded-xl bg-surface-container-low px-5 py-2.5 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-high">
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 active:scale-95"
          style={{
            background: saved ? "#22c55e" : "linear-gradient(135deg,#0058be,#4080f0)",
            boxShadow: saved ? "0 4px 14px #22c55e40" : "0 4px 14px #0058be30",
          }}
        >
          {saved && <IcoCheck />}
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default Settings;
