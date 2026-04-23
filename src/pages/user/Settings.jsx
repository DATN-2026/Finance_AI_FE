// File: src/pages/user/Settings.jsx
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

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

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* ── Page header (matches Dashboard pattern) ── */}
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

        {/* Avatar row */}
        <div className="mb-6 flex items-center gap-4">
          <div className="relative shrink-0">
            <div
              className="flex h-16 w-16 select-none items-center justify-center rounded-full text-2xl font-bold text-white"
              style={{ background: "linear-gradient(135deg,#0058be,#4080f0)" }}
            >
              A
            </div>
            <button
              title="Change photo"
              className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow transition-opacity hover:opacity-80"
            >
              <IcoCamera />
            </button>
          </div>
          <div>
            <p className="font-semibold text-on-surface">Alex Sterling</p>
            <p className="text-sm text-on-surface-variant">alex.sterling@vault.ai</p>
          </div>
        </div>

        <div className="mb-6 h-px bg-outline-variant/10" />

        {/* Profile fields */}
        <div className="grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
              Full Name
            </label>
            <input
              type="text"
              defaultValue="Alex Sterling"
              className="w-full rounded-xl border-2 border-transparent bg-surface-container-low px-4 py-3 text-sm text-on-surface outline-none transition-all duration-150 focus:border-primary/40"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
              Email
            </label>
            <input
              type="email"
              defaultValue="alex.sterling@vault.ai"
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
                {/* Mini preview */}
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
                  <p className="mt-0.5 text-xs leading-tight text-on-surface-variant">
                    {desc}
                  </p>
                </div>

                {/* Checkmark badge */}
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

      {/* ════════════ SECTION: Security ════════════ */}
      <section className="rounded-[1.5rem] border border-outline-variant/10 bg-surface-container-lowest p-6 shadow-ambient sm:p-8">
        <SectionHeader title="Security" subtitle="Manage your password and active sessions" />

        {/* Change password row */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-outline-variant/10 bg-surface-container-low p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <IcoKey />
            </span>
            <div>
              <p className="text-sm font-semibold text-on-surface">Change Password</p>
              <p className="text-xs text-on-surface-variant">Last updated 30 days ago</p>
            </div>
          </div>
          <button className="rounded-lg bg-surface-container-high px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-highest">
            Update
          </button>
        </div>

        {/* Active sessions */}
        <div className="rounded-xl border border-outline-variant/10 bg-surface-container-low p-4">
          <p className="mb-3 text-sm font-semibold text-on-surface">Active Sessions</p>
          <div className="space-y-3">
            {[
              { device: "Chrome · Windows 11", location: "Hanoi, VN", current: true },
              { device: "Safari · iPhone 15", location: "HCMC, VN", current: false },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-on-surface">{s.device}</p>
                    {s.current && (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant">{s.location}</p>
                </div>
                {!s.current && (
                  <button className="text-xs font-medium text-error transition-opacity hover:opacity-70">
                    Sign Out
                  </button>
                )}
              </div>
            ))}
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
