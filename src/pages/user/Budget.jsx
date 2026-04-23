// File: src/pages/user/Budget.jsx
import { Link } from "react-router-dom";
import Card from "../../components/common/Card";

const budgetCards = [
  {
    amount: "$840",
    budget: "$900",
    color: "bg-error",
    icon: "restaurant",
    iconClass: "bg-error-container text-on-error-container",
    label: "Food & Dining",
    note: "Over budget risk in 2 days",
    noteClass: "text-error",
    progress: "w-[93%]",
    statusIcon: "warning",
  },
  {
    amount: "$1,500",
    budget: "$1,500",
    color: "bg-primary",
    icon: "home",
    iconClass: "bg-secondary-container text-on-secondary-container",
    label: "Housing & Rent",
    note: "Budget fully used",
    noteClass: "text-secondary",
    progress: "w-full",
  },
  {
    amount: "$240",
    budget: "$400",
    color: "bg-primary",
    icon: "directions_car",
    iconClass: "bg-secondary-container text-on-secondary-container",
    label: "Transportation",
    note: "60% reached",
    noteClass: "text-secondary",
    progress: "w-[60%]",
  },
  {
    amount: "$280",
    budget: "$300",
    color: "bg-tertiary",
    icon: "movie",
    iconClass: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    label: "Entertainment",
    note: "Near limit: 85% reached",
    noteClass: "text-tertiary",
    progress: "w-[85%]",
    statusIcon: "error",
  },
  {
    amount: "$120",
    budget: "$500",
    color: "bg-primary",
    icon: "medical_services",
    iconClass: "bg-secondary-container text-on-secondary-container",
    label: "Healthcare",
    note: "Good pacing this month",
    noteClass: "text-secondary",
    progress: "w-[24%]",
  },
  {
    amount: "$210",
    budget: "$300",
    color: "bg-primary",
    icon: "bolt",
    iconClass: "bg-secondary-container text-on-secondary-container",
    label: "Utilities",
    note: "70% reached",
    noteClass: "text-secondary",
    progress: "w-[70%]",
  },
];

const Budget = () => (
  <div className="space-y-12 pb-40">
    <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
          Budgets
        </h1>
        <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
          Financial structure for the month of October.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest px-4 py-2 text-sm font-medium text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low">
          October 2024
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-container-lowest text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low">
          <span className="material-symbols-outlined text-base">chevron_left</span>
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-container-lowest text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low">
          <span className="material-symbols-outlined text-base">chevron_right</span>
        </button>
      </div>
    </section>

    <section className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <Card className="col-span-1 flex items-center justify-between rounded-xl border-0 bg-surface-container-low p-10 xl:col-span-7">
        <div className="space-y-6">
          <div>
            <p className="mb-1 text-sm font-bold uppercase tracking-widest text-secondary/70">
              Total Monthly Budget
            </p>
            <p className="text-4xl font-extrabold text-on-surface">$5,400.00</p>
          </div>
          <div className="flex gap-12">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-secondary">
                Spent
              </p>
              <p className="text-2xl font-bold text-primary">$3,842.10</p>
            </div>
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-secondary">
                Remaining
              </p>
              <p className="text-2xl font-bold text-on-surface">$1,557.90</p>
            </div>
          </div>
          <div className="pt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-sm font-bold text-amber-600">
              <span className="material-symbols-outlined text-sm">warning</span>
              3 categories require attention
            </span>
          </div>
        </div>

        <div className="relative hidden h-48 w-48 lg:block">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 192 192">
            <circle cx="96" cy="96" fill="transparent" r="88" stroke="#e1e2ec" strokeWidth="12" />
            <circle
              cx="96"
              cy="96"
              fill="transparent"
              r="88"
              stroke="#0058be"
              strokeDasharray="552.9"
              strokeDashoffset="160"
              strokeLinecap="round"
              strokeWidth="12"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-on-surface">71%</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">
              Utilized
            </span>
          </div>
        </div>
      </Card>

      <Link
        className="col-span-1 flex min-h-[20rem] w-full flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-outline-variant/30 bg-surface-container-low p-8 transition-all duration-300 hover:border-primary/30 hover:bg-white xl:col-span-5"
        to="/budget/create"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm transition-colors hover:text-primary">
          <span className="material-symbols-outlined text-3xl">add</span>
        </div>
        <span className="font-bold text-slate-500 transition-colors hover:text-primary">
          Create New Budget
        </span>
      </Link>
    </section>

    <div>
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {budgetCards.map((budget) => (
          <Card
            key={budget.label}
            className="rounded-[1.5rem] border border-surface-container-high/50 bg-surface-container-lowest p-5 shadow-sm"
          >
            <div className="mb-4 flex items-start justify-between">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full ${budget.iconClass}`}
              >
                <span className="material-symbols-outlined text-[18px]">{budget.icon}</span>
              </div>
              <details className="relative">
                <summary className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-400 hover:bg-surface-container">
                  <span className="material-symbols-outlined text-[18px]">more_vert</span>
                </summary>
                <div className="absolute right-0 z-20 mt-2 w-32 rounded-xl border border-surface-container-high bg-white p-1 shadow-lg">
                  <button
                    className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-container"
                    type="button"
                  >
                    Update
                  </button>
                  <button
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-error hover:bg-error-container/60"
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </details>
            </div>
            <h4 className="text-base font-semibold text-on-surface">{budget.label}</h4>
            <div className="mt-1 flex items-end gap-1">
              <span
                className={`text-3xl font-extrabold leading-none ${budget.noteClass === "text-error" ? "text-error" : "text-on-surface"}`}
              >
                {budget.amount}
              </span>
              <span className="text-[11px] font-semibold text-secondary">/ {budget.budget}</span>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
              <div className={`h-full rounded-full ${budget.color} ${budget.progress}`} />
            </div>
            <p
              className={`mt-3 flex items-center gap-1.5 text-[11px] font-medium ${budget.noteClass}`}
            >
              {budget.statusIcon ? (
                <span className="material-symbols-outlined text-[14px]">{budget.statusIcon}</span>
              ) : null}
              {budget.note}
            </p>
          </Card>
        ))}
      </section>

      <section className="mt-4 flex items-center justify-between border-t border-surface-container-high pt-6">
        <span className="text-xs font-medium text-slate-400">Showing 1-6 of 12 budgets</span>
        <div className="flex items-center gap-2">
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full border border-surface-container-high text-slate-500 opacity-30"
            disabled
            type="button"
          >
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white"
            type="button"
          >
            1
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium text-slate-500 transition-colors hover:bg-surface-container"
            type="button"
          >
            2
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full border border-surface-container-high text-slate-500 transition-colors hover:bg-surface-container"
            type="button"
          >
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </section>
    </div>
  </div>
);

export default Budget;
