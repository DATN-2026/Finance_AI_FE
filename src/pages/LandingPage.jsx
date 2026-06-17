import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import authService from "../services/authService";

const benefits = [
  {
    icon: "visibility",
    title: "See the full picture",
    description:
      "Income, expenses, budgets, and financial health come together in one calm monthly view.",
  },
  {
    icon: "forum",
    title: "Ask instead of searching",
    description:
      "Use natural language to understand spending, review recent activity, or add transactions.",
  },
  {
    icon: "track_changes",
    title: "Turn insight into action",
    description:
      "Set category budgets, catch overspending early, and build habits you can actually sustain.",
  },
];

const experienceSteps = [
  {
    number: "01",
    title: "Capture",
    description:
      "Record income and expenses with categories that match the way you manage your life.",
  },
  {
    number: "02",
    title: "Understand",
    description:
      "Read your cash flow, category mix, budget progress, and financial health at a glance.",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "Ask VaultAI focused questions and use the answer to make the next decision with confidence.",
  },
];

const comparisonRows = [
  ["Monthly overview", "Manual formulas", "Always organized"],
  ["Spending questions", "Search and calculate", "Ask in natural language"],
  ["Budget tracking", "Update every cell", "Progress updates automatically"],
  ["Financial context", "Scattered tabs", "One connected workspace"],
];

const faqs = [
  {
    question: "What can I manage with VaultAI?",
    answer:
      "You can record transactions, organize categories, plan monthly budgets, review your dashboard, and use the AI assistant to understand or add financial activity.",
  },
  {
    question: "Does the AI make financial decisions for me?",
    answer:
      "No. VaultAI helps you retrieve, summarize, and understand your own financial data. You remain in control of every financial decision.",
  },
  {
    question: "Can I use VaultAI without the AI assistant?",
    answer:
      "Yes. The dashboard, transaction manager, budgets, and categories work as a personal finance workspace on their own.",
  },
  {
    question: "Is this designed for businesses or individuals?",
    answer:
      "The current experience is designed for individuals who want a clearer monthly view of their personal income, spending, and budgets.",
  },
];

const getStoredSession = () => {
  const token = localStorage.getItem("accessToken");
  if (!token) return { authenticated: false, user: null };

  try {
    return {
      authenticated: true,
      user: JSON.parse(localStorage.getItem("user")),
    };
  } catch {
    return { authenticated: true, user: null };
  }
};

const BrandMark = () => (
  <span className="flex items-center gap-2.5">
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b5cff] text-white shadow-[0_8px_24px_rgba(11,92,255,0.24)]">
      <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
    </span>
    <span className="font-headline text-lg font-extrabold tracking-[-0.03em] text-[#101828]">
      Vault<span className="text-[#0b5cff]">AI</span>
    </span>
  </span>
);

const ProductPreview = () => (
  <div className="landing-product-float relative mx-auto w-full max-w-[690px]">
    <div className="absolute -inset-10 -z-10 rounded-full bg-blue-200/35 blur-3xl" />
    <div className="overflow-hidden rounded-[1.6rem] border border-slate-200/90 bg-white shadow-[0_32px_90px_rgba(36,50,82,0.16)]">
      <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff7168]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f9c74f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#5cc889]" />
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-1.5 text-[9px] font-bold tracking-[0.12em] text-slate-500">
          PERSONAL OVERVIEW
        </div>
        <span className="material-symbols-outlined text-[18px] text-slate-400">more_horiz</span>
      </div>

      <div className="grid min-h-[400px] grid-cols-[54px_1fr] bg-[#f8faff] sm:grid-cols-[144px_1fr]">
        <aside className="border-r border-slate-200/80 bg-white px-2 py-5 sm:px-3">
          <div className="mb-7 hidden px-2 sm:block">
            <BrandMark />
          </div>
          <div className="space-y-2">
            {[
              ["dashboard", "Overview"],
              ["receipt_long", "Transactions"],
              ["savings", "Budgets"],
              ["category", "Categories"],
            ].map(([icon, label], index) => (
              <div
                className={[
                  "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[10px] font-bold",
                  index === 0 ? "bg-blue-50 text-[#0b5cff]" : "text-slate-400",
                ].join(" ")}
                key={label}
              >
                <span className="material-symbols-outlined text-[17px]">{icon}</span>
                <span className="hidden sm:block">{label}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0 p-4 sm:p-5">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#0b5cff]">
                June overview
              </p>
              <h3 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
                Your money, clearly.
              </h3>
            </div>
            <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[9px] font-bold text-slate-500">
              June 2026
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              ["Income", "24.8M", "+8.2%", "text-emerald-600"],
              ["Expenses", "12.4M", "-3.1%", "text-rose-500"],
              ["Balance", "12.4M", "+16.7%", "text-[#0b5cff]"],
            ].map(([label, value, trend, color]) => (
              <div className="rounded-xl border border-slate-200/80 bg-white p-3" key={label}>
                <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  {label}
                </p>
                <p className="mt-1.5 text-[clamp(0.8rem,2vw,1.15rem)] font-extrabold text-slate-900">
                  {value}
                </p>
                <p className={`mt-1 text-[8px] font-bold ${color}`}>{trend} this month</p>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-extrabold text-slate-800">Cash flow</p>
                <span className="text-[8px] font-semibold text-slate-400">Last 6 months</span>
              </div>
              <div className="relative mt-4 h-24 overflow-hidden">
                <div className="absolute inset-x-0 top-1/4 border-t border-dashed border-slate-200" />
                <div className="absolute inset-x-0 top-2/4 border-t border-dashed border-slate-200" />
                <div className="absolute inset-x-0 top-3/4 border-t border-dashed border-slate-200" />
                <svg
                  aria-label="Cash flow trend"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  role="img"
                  viewBox="0 0 420 100"
                >
                  <defs>
                    <linearGradient id="landingChartFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#0b5cff" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#0b5cff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 78 C45 68, 67 75, 105 55 S170 66, 210 42 S278 52, 315 27 S375 40, 420 13 L420 100 L0 100 Z"
                    fill="url(#landingChartFill)"
                  />
                  <path
                    className="landing-chart-line"
                    d="M0 78 C45 68, 67 75, 105 55 S170 66, 210 42 S278 52, 315 27 S375 40, 420 13"
                    fill="none"
                    pathLength="1"
                    stroke="#0b5cff"
                    strokeLinecap="round"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="mt-2 flex justify-between text-[7px] font-semibold text-slate-400">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <p className="text-[10px] font-extrabold text-slate-800">Budget pulse</p>
              <div className="mt-4 space-y-3">
                {[
                  ["Food", 72, "bg-amber-400"],
                  ["Transport", 48, "bg-[#0b5cff]"],
                  ["Shopping", 31, "bg-emerald-400"],
                ].map(([label, value, color]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-[8px] font-bold">
                      <span className="text-slate-600">{label}</span>
                      <span className="text-slate-400">{value}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${color}`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="landing-assistant-float absolute -bottom-10 -right-2 w-[260px] rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_20px_50px_rgba(30,50,90,0.18)] sm:-right-8 sm:w-[300px]">
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 text-white">
          <span className="material-symbols-outlined text-[16px]">smart_toy</span>
        </span>
        <div>
          <p className="text-[10px] font-extrabold text-slate-800">VaultAI Assistant</p>
          <p className="text-[8px] font-semibold text-emerald-600">Ready to help</p>
        </div>
      </div>
      <div className="mt-3 rounded-xl bg-slate-100 px-3 py-2 text-[9px] font-semibold leading-4 text-slate-600">
        How much did I spend on food last month?
      </div>
      <div className="mt-2 rounded-xl bg-[#0b5cff] px-3 py-2 text-[9px] leading-4 text-white">
        You spent <strong>610,000 VND</strong> across 16 food transactions.
      </div>
    </div>
  </div>
);

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [session, setSession] = useState(getStoredSession);
  const { setForcedTheme } = useTheme();
  const isAdmin = String(session.user?.role || "").toLowerCase() === "admin";
  const primaryPath = session.authenticated
    ? isAdmin
      ? "/admin/dashboard"
      : "/dashboard"
    : "/register";
  const primaryLabel = session.authenticated
    ? isAdmin
      ? "Open admin console"
      : "Open dashboard"
    : "Start for free";

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setIsMenuOpen(false);
  };

  useEffect(() => {
    let isMounted = true;

    const syncSession = async () => {
      const storedSession = getStoredSession();

      if (!storedSession.authenticated) {
        if (isMounted) setSession(storedSession);
        return;
      }

      if (storedSession.user?.role) {
        if (isMounted) setSession(storedSession);
        return;
      }

      try {
        const user = await authService.getCurrentUser();
        if (isMounted) setSession({ authenticated: true, user });
      } catch {
        if (isMounted) setSession(storedSession);
      }
    };

    syncSession();
    window.addEventListener("auth-change", syncSession);
    window.addEventListener("storage", syncSession);

    return () => {
      isMounted = false;
      window.removeEventListener("auth-change", syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  useEffect(() => {
    setForcedTheme("light");
    const previousTitle = document.title;
    document.title = "VaultAI | Personal finance, made clear";

    const revealElements = document.querySelectorAll("[data-landing-reveal]");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      },
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      setForcedTheme(null);
      document.title = previousTitle;
    };
  }, [setForcedTheme]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fbfcff] font-body text-[#101828]">
      <header className="landing-header landing-header-enter fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-[#fbfcff]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link aria-label="VaultAI home" to="/">
            <BrandMark />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {[
              ["Product", "product"],
              ["How it works", "how-it-works"],
              ["Compare", "compare"],
              ["FAQ", "faq"],
            ].map(([label, sectionId]) => (
              <button
                className="text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950"
                key={label}
                onClick={() => scrollToSection(sectionId)}
                type="button"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {!session.authenticated ? (
              <Link
                className="rounded-xl px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100"
                to="/login"
              >
                Sign in
              </Link>
            ) : null}
            <Link
              className="rounded-xl bg-[#0b5cff] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(11,92,255,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#004de0]"
              to={primaryPath}
            >
              {primaryLabel}
            </Link>
          </div>

          <button
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden"
            onClick={() => setIsMenuOpen((current) => !current)}
            type="button"
          >
            <span className="material-symbols-outlined text-[22px]">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {isMenuOpen ? (
          <div className="border-t border-slate-200 bg-white px-5 py-5 shadow-xl md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {[
                ["Product", "product"],
                ["How it works", "how-it-works"],
                ["Compare", "compare"],
                ["FAQ", "faq"],
              ].map(([label, sectionId]) => (
                <button
                  className="rounded-xl px-3 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                  key={label}
                  onClick={() => scrollToSection(sectionId)}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {!session.authenticated ? (
                <Link
                  className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700"
                  to="/login"
                >
                  Sign in
                </Link>
              ) : null}
              <Link
                className={`${session.authenticated ? "col-span-2" : ""} rounded-xl bg-[#0b5cff] px-4 py-3 text-center text-sm font-bold text-white`}
                to={primaryPath}
              >
                {primaryLabel}
              </Link>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section className="relative overflow-hidden px-5 pb-28 pt-32 sm:px-8 sm:pt-40 lg:pb-36">
          <div className="landing-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-100/55 blur-[120px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
            <div className="max-w-2xl">
              <div className="landing-hero-enter inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#074fc8] [--hero-delay:120ms]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0b5cff]" />
                Personal finance with an AI advantage
              </div>
              <h1 className="landing-hero-enter mt-7 max-w-[680px] font-headline text-[clamp(3.3rem,7vw,6.4rem)] font-extrabold leading-[0.98] tracking-[-0.065em] text-[#0d172a] [--hero-delay:210ms]">
                Know where your money goes.
                <span className="block text-[#0b5cff]">Know what to do next.</span>
              </h1>
              <p className="landing-hero-enter mt-7 max-w-xl text-lg leading-8 text-slate-600 [--hero-delay:300ms]">
                VaultAI brings transactions, budgets, cash flow, and an intelligent financial
                assistant into one focused workspace built for everyday decisions.
              </p>
              <div className="landing-hero-enter mt-9 flex flex-col gap-3 sm:flex-row [--hero-delay:390ms]">
                <Link
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0b5cff] px-6 py-4 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(11,92,255,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#004de0]"
                  to={primaryPath}
                >
                  {primaryLabel}
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-0.5">
                    arrow_forward
                  </span>
                </Link>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-extrabold text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50"
                  onClick={() => scrollToSection("product")}
                  type="button"
                >
                  See the product
                  <span className="material-symbols-outlined text-[18px]">south</span>
                </button>
              </div>
              <div className="landing-hero-enter mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 [--hero-delay:480ms]">
                {[
                  "No credit card required",
                  "Built for personal finance",
                  "You stay in control",
                ].map((item) => (
                  <span className="flex items-center gap-1.5" key={item}>
                    <span className="material-symbols-outlined text-[15px] text-emerald-600">
                      check_circle
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="landing-preview-enter pb-10 lg:pt-8">
              <ProductPreview />
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200/80 bg-white px-5 py-7 sm:px-8">
          <div
            className="landing-reveal mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center lg:flex-row lg:text-left"
            data-landing-reveal
          >
            <p className="max-w-md text-sm font-bold text-slate-500">
              One connected workspace for the financial questions that happen every month.
            </p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
              {[
                ["monitoring", "Cash flow"],
                ["receipt_long", "Transactions"],
                ["savings", "Budgets"],
                ["smart_toy", "AI guidance"],
              ].map(([icon, label]) => (
                <span
                  className="flex items-center gap-2 text-sm font-extrabold text-slate-700"
                  key={label}
                >
                  <span className="material-symbols-outlined text-[19px] text-[#0b5cff]">
                    {icon}
                  </span>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div
              className="landing-reveal grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-end"
              data-landing-reveal
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0b5cff]">
                  The real problem
                </p>
                <h2 className="mt-4 max-w-xl text-4xl font-extrabold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
                  Financial data is everywhere. Understanding is nowhere.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:justify-self-end">
                Bank activity, notes, spreadsheets, and memory rarely produce a confident answer.
                VaultAI replaces the monthly reconstruction with a system that stays organized and
                responds in plain language.
              </p>
            </div>

            <div className="mt-16 grid gap-5 md:grid-cols-3">
              {benefits.map((benefit, index) => (
                <article
                  className="landing-reveal landing-card-lift rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-[0_14px_40px_rgba(30,50,90,0.06)]"
                  data-landing-reveal
                  key={benefit.title}
                  style={{ "--reveal-delay": `${index * 90}ms` }}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#0b5cff]">
                    <span className="material-symbols-outlined text-[22px]">{benefit.icon}</span>
                  </span>
                  <h3 className="mt-7 text-xl font-extrabold tracking-tight text-slate-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-20 bg-[#0d172a] px-5 py-24 text-white sm:px-8 lg:py-32"
          id="product"
        >
          <div className="mx-auto max-w-7xl">
            <div className="landing-reveal mx-auto max-w-3xl text-center" data-landing-reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-300">
                Product experience
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl">
                Clarity first. Intelligence where it helps.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                The dashboard tells you what changed. VaultAI helps you understand why.
              </p>
            </div>

            <div className="mt-16 grid gap-5 lg:grid-cols-2">
              <article
                className="landing-reveal landing-card-lift overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 sm:p-9"
                data-landing-reveal
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-300">
                      Financial overview
                    </p>
                    <h3 className="mt-3 text-2xl font-extrabold">Read the month in seconds.</h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
                      Compare income and expenses, inspect category spending, and see whether your
                      budgets are healthy without rebuilding a report.
                    </p>
                  </div>
                  <span className="material-symbols-outlined rounded-2xl bg-blue-400/15 p-3 text-blue-200">
                    space_dashboard
                  </span>
                </div>
                <div className="mt-8 rounded-2xl border border-white/10 bg-[#111d33] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">Spending by category</span>
                    <span className="text-[10px] font-semibold text-slate-500">June</span>
                  </div>
                  <div className="mt-6 space-y-4">
                    {[
                      ["Food & dining", "4.2M VND", 76, "bg-blue-400"],
                      ["Transport", "2.1M VND", 48, "bg-emerald-400"],
                      ["Shopping", "1.4M VND", 32, "bg-violet-400"],
                    ].map(([label, value, width, color]) => (
                      <div key={label}>
                        <div className="mb-2 flex justify-between text-xs">
                          <span className="font-bold text-slate-200">{label}</span>
                          <span className="text-slate-400">{value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/[0.06]">
                          <div
                            className={`h-full rounded-full ${color}`}
                            style={{ width: `${width}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              <article
                className="landing-reveal landing-card-lift overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 sm:p-9"
                data-landing-reveal
                style={{ "--reveal-delay": "100ms" }}
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-300">
                      AI assistant
                    </p>
                    <h3 className="mt-3 text-2xl font-extrabold">Ask about your own numbers.</h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
                      Request a spending summary, check budget status, review recent transactions,
                      or capture a new expense in natural language.
                    </p>
                  </div>
                  <span className="material-symbols-outlined rounded-2xl bg-emerald-400/15 p-3 text-emerald-200">
                    auto_awesome
                  </span>
                </div>
                <div className="mt-8 rounded-2xl border border-white/10 bg-[#111d33] p-5">
                  <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-white px-4 py-3 text-sm font-semibold text-slate-800">
                    Show my biggest food expense last month.
                  </div>
                  <div className="mt-3 max-w-[88%] rounded-2xl rounded-tl-sm bg-gradient-to-br from-[#0b5cff] to-[#087f8c] px-4 py-3 text-sm leading-6 text-white">
                    Your largest food expense was <strong>150,000 VND</strong> at Doki Buffet on May
                    20.
                  </div>
                  <div className="mt-5 flex gap-2">
                    {["Check budget", "Recent expenses", "Add transaction"].map((action) => (
                      <span
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[9px] font-bold text-slate-300"
                        key={action}
                      >
                        {action}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32" id="how-it-works">
          <div className="mx-auto max-w-7xl">
            <div className="landing-reveal max-w-2xl" data-landing-reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0b5cff]">
                How it works
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.045em] text-slate-950 sm:text-5xl">
                A simple loop that improves every month.
              </h2>
            </div>
            <div className="mt-14 grid gap-0 border-y border-slate-200 md:grid-cols-3">
              {experienceSteps.map((step, index) => (
                <article
                  className={`landing-reveal py-8 md:px-8 md:py-10 ${index > 0 ? "border-t border-slate-200 md:border-l md:border-t-0" : ""}`}
                  data-landing-reveal
                  key={step.number}
                  style={{ "--reveal-delay": `${index * 90}ms` }}
                >
                  <p className="font-mono text-xs font-bold text-[#0b5cff]">{step.number}</p>
                  <h3 className="mt-8 text-2xl font-extrabold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 bg-slate-100/70 px-5 py-24 sm:px-8 lg:py-32" id="compare">
          <div className="mx-auto max-w-6xl">
            <div className="landing-reveal mx-auto max-w-3xl text-center" data-landing-reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0b5cff]">
                A better default
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.045em] text-slate-950 sm:text-5xl">
                Less maintenance than a spreadsheet. More context than a tracker.
              </h2>
            </div>

            <div
              className="landing-reveal mt-14 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(30,50,90,0.08)]"
              data-landing-reveal
            >
              <div className="grid grid-cols-[1.2fr_0.9fr_0.9fr] border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-slate-500 sm:px-8">
                <span>Workflow</span>
                <span>Spreadsheet</span>
                <span className="text-[#0b5cff]">VaultAI</span>
              </div>
              {comparisonRows.map(([label, before, after], index) => (
                <div
                  className="landing-row-enter grid grid-cols-[1.2fr_0.9fr_0.9fr] items-center border-b border-slate-100 px-5 py-5 text-xs last:border-b-0 sm:px-8 sm:text-sm"
                  key={label}
                  style={{ "--row-delay": `${180 + index * 70}ms` }}
                >
                  <span className="font-extrabold text-slate-800">{label}</span>
                  <span className="pr-3 text-slate-500">{before}</span>
                  <span className="flex items-center gap-2 font-bold text-slate-800">
                    <span className="material-symbols-outlined hidden text-[17px] text-emerald-600 sm:inline">
                      check_circle
                    </span>
                    {after}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32" id="faq">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="landing-reveal" data-landing-reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0b5cff]">
                FAQ
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.045em] text-slate-950">
                The practical questions.
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-600">
                VaultAI is designed to make personal finance easier to understand, without
                pretending software can make personal decisions for you.
              </p>
            </div>
            <div
              className="landing-reveal divide-y divide-slate-200 border-y border-slate-200"
              data-landing-reveal
              style={{ "--reveal-delay": "100ms" }}
            >
              {faqs.map((faq, index) => (
                <details
                  className="landing-faq-item group py-1"
                  key={faq.question}
                  style={{ "--faq-delay": `${180 + index * 60}ms` }}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-base font-extrabold text-slate-900">
                    {faq.question}
                    <span className="material-symbols-outlined text-[21px] text-slate-400 transition-transform group-open:rotate-45">
                      add
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 pt-4 sm:px-8 lg:pb-28">
          <div
            className="landing-reveal relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#0d172a] text-white shadow-[0_28px_80px_rgba(15,23,42,0.18)] lg:grid-cols-[1.2fr_0.8fr]"
            data-landing-reveal
          >
            <div className="landing-cta-grid pointer-events-none absolute inset-0 opacity-20" />
            <div className="pointer-events-none absolute -left-24 -top-32 h-96 w-96 rounded-full bg-blue-500/25 blur-[100px]" />

            <div className="relative px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-200">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />A clearer financial routine
              </div>
              <h2 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
                Move from scattered numbers to one confident next step.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
                Bring your transactions, budgets, monthly trends, and AI-assisted answers into one
                workspace that stays ready when you need it.
              </p>

              <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-300 sm:grid-cols-3">
                {[
                  ["visibility", "Understand the month"],
                  ["savings", "Stay ahead of budgets"],
                  ["forum", "Ask with context"],
                ].map(([icon, label]) => (
                  <span className="flex items-center gap-2" key={label}>
                    <span className="material-symbols-outlined text-[18px] text-blue-300">
                      {icon}
                    </span>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex items-center border-t border-white/10 bg-white/[0.045] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <div className="w-full rounded-[1.5rem] border border-white/10 bg-[#111d33]/90 p-6 shadow-2xl shadow-slate-950/20">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500 text-white shadow-lg shadow-blue-500/25">
                  <span className="material-symbols-outlined text-[22px]">
                    {isAdmin ? "admin_panel_settings" : "space_dashboard"}
                  </span>
                </span>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-300">
                  {session.authenticated ? "Your workspace is ready" : "Create your workspace"}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                  {session.authenticated
                    ? isAdmin
                      ? "Continue to system operations."
                      : "Continue where you left off."
                    : "Start with your first clear month."}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {session.authenticated
                    ? `Signed in as ${session.user?.email || session.user?.name || "your account"}.`
                    : "No credit card required. Set up your account and begin organizing your personal finances."}
                </p>
                <Link
                  className="group mt-7 flex w-full items-center justify-between rounded-xl bg-white px-4 py-3.5 text-sm font-extrabold text-[#0b5cff] transition-all hover:bg-blue-50"
                  to={primaryPath}
                >
                  {primaryLabel}
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
                {!session.authenticated ? (
                  <p className="mt-4 text-center text-xs text-slate-500">
                    Already have an account?{" "}
                    <Link className="font-bold text-slate-300 hover:text-white" to="/login">
                      Sign in
                    </Link>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-5 pb-8 pt-14 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-slate-200 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.75fr_0.75fr_1fr]">
            <div>
              <BrandMark />
              <p className="mt-5 max-w-sm text-sm leading-6 text-slate-500">
                A focused personal finance workspace for tracking the month, understanding spending,
                and asking better questions about your money.
              </p>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
                Product
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm font-semibold text-slate-600">
                <button
                  className="text-left hover:text-[#0b5cff]"
                  onClick={() => scrollToSection("product")}
                  type="button"
                >
                  Experience
                </button>
                <button
                  className="text-left hover:text-[#0b5cff]"
                  onClick={() => scrollToSection("how-it-works")}
                  type="button"
                >
                  How it works
                </button>
                <button
                  className="text-left hover:text-[#0b5cff]"
                  onClick={() => scrollToSection("compare")}
                  type="button"
                >
                  Compare
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
                Learn
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm font-semibold text-slate-600">
                <button
                  className="text-left hover:text-[#0b5cff]"
                  onClick={() => scrollToSection("faq")}
                  type="button"
                >
                  FAQ
                </button>
                <button
                  className="text-left hover:text-[#0b5cff]"
                  onClick={() => scrollToSection("product")}
                  type="button"
                >
                  AI Assistant
                </button>
                <button
                  className="text-left hover:text-[#0b5cff]"
                  onClick={() => scrollToSection("product")}
                  type="button"
                >
                  Budget tracking
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
                Account
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-500">
                {session.authenticated
                  ? isAdmin
                    ? "Manage users, categories, and AI operations."
                    : "Return to your personal finance workspace."
                  : "Create an account or continue with your existing workspace."}
              </p>
              <Link
                className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#0b5cff] hover:text-[#0045c7]"
                to={primaryPath}
              >
                {primaryLabel}
                <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs font-medium text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} VaultAI. Personal finance, made clear.</p>
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Product experience
              </span>
              {!session.authenticated ? (
                <Link className="font-bold text-slate-500 hover:text-slate-900" to="/login">
                  Sign in
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
