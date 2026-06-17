import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const productPoints = [
  {
    icon: "receipt_long",
    title: "Keep activity organized",
    description: "Review income and expenses in one searchable transaction history.",
  },
  {
    icon: "account_balance_wallet",
    title: "Stay close to your budgets",
    description: "Compare planned and actual spending throughout the month.",
  },
  {
    icon: "forum",
    title: "Ask with context",
    description: "Use the VaultAI assistant to understand your own financial data.",
  },
];

const Brand = () => (
  <span className="flex items-center gap-3">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b5cff] text-white shadow-[0_10px_26px_rgba(11,92,255,0.24)]">
      <span className="material-symbols-outlined text-[21px]">account_balance_wallet</span>
    </span>
    <span className="font-headline text-lg font-extrabold tracking-[-0.035em] text-slate-950">
      Vault<span className="text-[#0b5cff]">AI</span>
    </span>
  </span>
);

const AuthShell = ({ children, description, eyebrow, title }) => {
  const { setForcedTheme } = useTheme();

  useEffect(() => {
    setForcedTheme("light");
    return () => setForcedTheme(null);
  }, [setForcedTheme]);

  return (
    <div className="auth-route-enter relative h-dvh overflow-y-auto bg-[#f7f9fc] font-body text-slate-950">
      <div className="auth-ambient-enter pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-blue-200/45 blur-[120px]" />
        <div className="absolute -bottom-48 -right-32 h-[34rem] w-[34rem] rounded-full bg-cyan-100/50 blur-[130px]" />
        <div className="auth-page-grid absolute inset-0 opacity-60" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1240px] flex-col px-5 py-4 sm:px-8 sm:py-5">
        <header className="flex shrink-0 items-center justify-between">
          <Link
            aria-label="VaultAI home"
            className="rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100"
            to="/"
          >
            <Brand />
          </Link>
          <Link
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm backdrop-blur transition-all hover:border-blue-200 hover:text-[#0b5cff] focus:outline-none focus:ring-4 focus:ring-blue-100"
            to="/"
          >
            <span className="material-symbols-outlined text-[18px] transition-transform group-hover:-translate-x-0.5">
              arrow_back
            </span>
            Back to home
          </Link>
        </header>

        <main className="my-auto grid min-h-0 w-full items-stretch gap-5 py-5 lg:h-[calc(100dvh-148px)] lg:max-h-[660px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-0 lg:py-4">
          <section className="auth-copy-enter relative hidden min-h-0 overflow-hidden rounded-l-[2rem] bg-[#0d172a] p-8 text-white lg:flex lg:flex-col lg:justify-between xl:p-10">
            <div className="auth-panel-grid pointer-events-none absolute inset-0 opacity-25" />
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/25 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 right-[-5rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-[100px]" />

            <div className="relative">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-300">
                {eyebrow}
              </p>
              <h1 className="mt-4 max-w-xl font-headline text-[clamp(2.35rem,3.35vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.055em]">
                {title}
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300 xl:text-base">
                {description}
              </p>
            </div>

            <div className="relative mt-8 space-y-2.5">
              {productPoints.map((point) => (
                <div
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-3.5 backdrop-blur"
                  key={point.title}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-400/15 text-blue-200">
                    <span className="material-symbols-outlined text-[17px]">{point.icon}</span>
                  </span>
                  <div>
                    <p className="text-[13px] font-extrabold text-white">{point.title}</p>
                    <p className="mt-0.5 text-[11px] leading-4 text-slate-400">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="auth-card-enter flex min-h-0 items-center overflow-y-auto rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-[0_28px_80px_rgba(30,50,90,0.12)] sm:p-8 lg:rounded-l-none lg:p-9 xl:p-10">
            <div className="mx-auto w-full max-w-[480px]">{children}</div>
          </section>
        </main>

        <footer className="flex shrink-0 flex-col items-center justify-between gap-2 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} VaultAI. Personal finance, made clear.</p>
          <p>Your financial decisions always remain yours.</p>
        </footer>
      </div>
    </div>
  );
};

export default AuthShell;
