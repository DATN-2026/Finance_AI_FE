// File: src/pages/user/Transactions.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

const rows = [
  {
    id: "trx-1",
    amount: "-$1,299.00",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Technology",
    categoryClass: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
    date: "Oct 24, 2023",
    description: "Hardware Purchase - iPhone 15 Pro",
    icon: "devices",
    iconClass: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400",
    title: "Apple Store Soho",
  },
  {
    id: "trx-2",
    amount: "+$8,420.50",
    amountClass: "text-emerald-600 dark:text-emerald-400",
    category: "Income",
    categoryClass: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    date: "Oct 23, 2023",
    description: "Invoiced Services - Q3 Project Beta",
    icon: "account_balance",
    iconClass: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
    title: "Stripe Payout",
  },
  {
    id: "trx-3",
    amount: "-$485.20",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Lifestyle",
    categoryClass: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
    date: "Oct 21, 2023",
    description: "Client Dinner - Venture Partnership",
    icon: "restaurant",
    iconClass: "bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400",
    title: "Nobu Downtown",
  },
  {
    id: "trx-4",
    amount: "-$2,140.00",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Travel",
    categoryClass: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300",
    date: "Oct 20, 2023",
    description: "Travel - Zurich Conference",
    icon: "flight",
    iconClass: "bg-cyan-50 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400",
    title: "Delta Air Lines",
  },
  {
    id: "trx-5",
    amount: "-$45.00",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Fixed Costs",
    categoryClass: "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300",
    date: "Oct 19, 2023",
    description: "Monthly Subscription - Infrastructure",
    icon: "bolt",
    iconClass: "bg-slate-100 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400",
    title: "Cloud Architecture SAAS",
  },
  {
    id: "trx-6",
    amount: "-$60.00",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Lifestyle",
    categoryClass: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
    date: "Oct 18, 2023",
    description: "Gym Membership",
    icon: "fitness_center",
    iconClass: "bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400",
    title: "Equinox",
  },
  {
    id: "trx-7",
    amount: "-$12.50",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Food",
    categoryClass: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    date: "Oct 18, 2023",
    description: "Morning Coffee",
    icon: "local_cafe",
    iconClass: "bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
    title: "Starbucks",
  },
  {
    id: "trx-8",
    amount: "+$250.00",
    amountClass: "text-emerald-600 dark:text-emerald-400",
    category: "Refund",
    categoryClass: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    date: "Oct 17, 2023",
    description: "Product Return - Desk Chair",
    icon: "assignment_return",
    iconClass: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
    title: "Amazon",
  },
  {
    id: "trx-9",
    amount: "-$125.00",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Fixed Costs",
    categoryClass: "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300",
    date: "Oct 15, 2023",
    description: "Internet Bill",
    icon: "router",
    iconClass: "bg-slate-100 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400",
    title: "Comcast",
  },
  {
    id: "trx-10",
    amount: "-$320.00",
    amountClass: "text-rose-600 dark:text-rose-400",
    category: "Shopping",
    categoryClass: "bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300",
    date: "Oct 14, 2023",
    description: "Groceries & Supplies",
    icon: "shopping_cart",
    iconClass: "bg-pink-50 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400",
    title: "Whole Foods",
  },
];

const Transactions = () => {
  const navigate = useNavigate();
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleReset = () => {
    setTypeFilter("");
    setCategoryFilter("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="space-y-8 pb-20">
      <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            Ledger <span className="text-primary">&amp;</span> Flows
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            A curated view of your financial movements, analyzed by AI for precision and patterns.
          </p>
        </div>
        <Button
          className="h-11 px-5 shadow-lg text-sm"
          onClick={() => navigate("/transactions/create")}
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Transaction
        </Button>
      </section>

      <section className="grid grid-cols-1 gap-4 rounded-lg bg-surface-container-low p-4 md:grid-cols-12">
        <div className="md:col-span-2">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            Type
          </label>
          <div className="relative">
            <select
              className="w-full appearance-none rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 pr-10 text-sm text-on-surface focus:border-primary focus:outline-none"
              onChange={(event) => setTypeFilter(event.target.value)}
              value={typeFilter}
            >
              <option value="">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              expand_more
            </span>
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            Category
          </label>
          <input
            className="w-full rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface placeholder:text-slate-500 focus:border-primary focus:outline-none"
            onChange={(event) => setCategoryFilter(event.target.value)}
            placeholder="Search category"
            type="text"
            value={categoryFilter}
          />
        </div>
        <div className="md:col-span-3">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            Start date
          </label>
          <div className="relative">
            <input
              className="w-full appearance-none rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none dark:[color-scheme:dark]"
              onChange={(event) => setStartDate(event.target.value)}
              type="date"
              value={startDate}
            />
          </div>
        </div>
        <div className="md:col-span-3">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            End date
          </label>
          <div className="relative">
            <input
              className="w-full appearance-none rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none dark:[color-scheme:dark]"
              onChange={(event) => setEndDate(event.target.value)}
              type="date"
              value={endDate}
            />
          </div>
        </div>
        <div className="flex items-end md:col-span-2">
          <Button className="w-full" onClick={handleReset} variant="secondary">
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            Clear Filters
          </Button>
        </div>
      </section>

      <Card className="overflow-hidden rounded-lg border-0 bg-surface-container-lowest">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low/50 dark:bg-white/5">
                <th className="px-8 py-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Date
                </th>
                <th className="px-8 py-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Entity &amp; Description
                </th>
                <th className="px-8 py-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Category
                </th>
                <th className="px-8 py-5 text-right text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Amount
                </th>
                <th className="px-8 py-5 text-center text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low dark:divide-white/5">
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="group transition-colors hover:bg-surface-container-low/30 dark:hover:bg-white/5"
                >
                  <td className="px-8 py-6">
                    <span className="text-sm font-medium text-slate-400">{row.date}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${row.iconClass}`}
                      >
                        <span className="material-symbols-outlined text-xl">{row.icon}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{row.title}</p>
                        <p className="text-xs text-slate-400">{row.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${row.categoryClass}`}
                    >
                      {row.category}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className={`text-sm font-bold ${row.amountClass}`}>{row.amount}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center gap-3 opacity-0 transition-opacity group-hover:opacity-100">
                      <button
                        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        onClick={() =>
                          navigate("/transactions/create", {
                            state: { mode: "update", transaction: row },
                          })
                        }
                        type="button"
                        title="Edit"
                      >
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button
                        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                        type="button"
                        title="Delete"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-surface-container-low dark:border-white/5 bg-surface-container-low/20 dark:bg-white/5 px-8 py-6">
          <span className="text-xs font-medium text-slate-400">
            Showing 1-10 of 2,491 transactions
          </span>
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
              className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium text-slate-500 transition-colors hover:bg-surface-container"
              type="button"
            >
              3
            </button>
            <span className="mx-1 text-slate-300">...</span>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full border border-surface-container-high text-slate-500 transition-colors hover:bg-surface-container"
              type="button"
            >
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </Card>

    </div>
  );
};

export default Transactions;
