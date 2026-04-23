// File: src/pages/user/CreateBudget.jsx
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

const initialCategories = [
  { icon: "home", label: "Housing", color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { icon: "restaurant", label: "Food", color: "text-rose-500", bg: "bg-rose-500/10" },
  { icon: "commute", label: "Transport", color: "text-cyan-500", bg: "bg-cyan-500/10" },
  { icon: "movie", label: "Leisure", color: "text-amber-500", bg: "bg-amber-500/10" },
  { icon: "shopping_bag", label: "Retail", color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { icon: "bolt", label: "Utilities", color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: "medical_services", label: "Healthcare", color: "text-pink-500", bg: "bg-pink-500/10" },
  { icon: "school", label: "Education", color: "text-indigo-400", bg: "bg-indigo-400/10" },
  { icon: "security", label: "Insurance", color: "text-slate-400", bg: "bg-slate-400/10" },
  { icon: "savings", label: "Savings", color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { icon: "payments", label: "Debt", color: "text-rose-400", bg: "bg-rose-400/10" },
  { icon: "flight", label: "Travel", color: "text-sky-500", bg: "bg-sky-500/10" },
  { icon: "subscriptions", label: "Subs", color: "text-purple-500", bg: "bg-purple-500/10" },
  { icon: "pets", label: "Pets", color: "text-orange-500", bg: "bg-orange-500/10" },
  { icon: "fitness_center", label: "Fitness", color: "text-red-500", bg: "bg-red-500/10" },
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => currentYear + i);

const CreateBudget = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("Housing");
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState(months[new Date().getMonth()]);
  const [year, setYear] = useState(currentYear);
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleCategories = useMemo(() => {
    return isExpanded ? initialCategories : initialCategories.slice(0, 6);
  }, [isExpanded]);

  return (
    <div className="mx-auto w-full space-y-8 pb-32 pt-6">
      {/* Upper Navigation / Actions */}
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            Create <span className="text-primary">Budget</span>
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            Define your financial boundaries for {month} {year}.
          </p>
        </div>
        <Button onClick={() => navigate("/budget")} variant="ghost" className="px-6">
          <span className="material-symbols-outlined text-lg">close</span>
          Cancel
        </Button>
      </section>

      {/* Main Content Card */}
      <Card className="overflow-visible border-0 bg-surface-container-lowest p-1 shadow-2xl shadow-blue-900/10">
        <div className="space-y-0.5">
          {/* Section: Amount Allocation */}
          <div className="rounded-t-[1.4rem] bg-gradient-to-b from-primary/[0.03] to-transparent p-10 pb-12">
            <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
              <div className="w-full space-y-3 md:max-w-md">
                <label className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
                  Budget Limit
                </label>
                <div className="relative">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 text-4xl font-black text-on-surface-variant/30">
                    $
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full border-none bg-transparent p-0 pl-8 text-6xl font-black text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0"
                  />
                </div>
              </div>

              <div className="flex w-full shrink-0 items-center gap-3 sm:w-auto">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant/60">Month</label>
                  <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="rounded-xl border border-outline-variant/30 bg-surface-container-high px-4 py-2.5 text-sm font-bold text-on-surface shadow-sm outline-none transition-all focus:border-primary/50"
                  >
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant/60">Year</label>
                  <select
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="rounded-xl border border-outline-variant/30 bg-surface-container-high px-4 py-2.5 text-sm font-bold text-on-surface shadow-sm outline-none transition-all focus:border-primary/50"
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-outline-variant/20 mx-10" />

          {/* Section: Category Selection */}
          <div className="p-10 space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-on-surface">Curated Categories</h3>
                <p className="text-xs font-medium text-on-surface-variant opacity-60">
                  Select the area of finance this budget controls.
                </p>
              </div>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 rounded-full border border-outline-variant/40 px-5 py-2 text-xs font-bold text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                {isExpanded ? "Fewer" : "More Categories"}
                <span className="material-symbols-outlined text-[18px]">
                  {isExpanded ? "collapse_all" : "expand_all"}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {visibleCategories.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => setSelectedCategory(cat.label)}
                  className={`group relative flex items-center gap-4 rounded-xl border-2 p-4 transition-all duration-300 ${
                    selectedCategory === cat.label
                      ? "border-primary bg-primary/[0.04] shadow-md shadow-primary/5"
                      : "border-transparent bg-surface hover:border-surface-variant/40"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${cat.bg} ${cat.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <span
                      className={`material-symbols-outlined text-2xl ${selectedCategory === cat.label ? "font-fill" : ""}`}
                    >
                      {cat.icon}
                    </span>
                  </div>
                  <div className="text-left">
                    <p
                      className={`text-sm font-bold ${selectedCategory === cat.label ? "text-primary" : "text-on-surface"}`}
                    >
                      {cat.label}
                    </p>
                    <p className={`text-[10px] font-medium ${selectedCategory === cat.label ? "text-primary/70" : "text-on-surface-variant/60"}`}>Select Category</p>
                  </div>
                  {selectedCategory === cat.label && (
                    <div className="absolute top-2 right-2 text-primary font-fill">
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-outline-variant/10 mx-10" />

          {/* Footer Area inside the Card */}
          <div className="p-10 bg-surface-container-low/30 rounded-b-[1.4rem]">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-sm font-bold text-on-surface">Ready to specialize?</p>
                <p className="text-xs font-medium text-on-surface-variant opacity-70">
                  Limiting <span className="font-bold text-primary">{selectedCategory}</span> for{" "}
                  <span className="underline decoration-primary decoration-2 underline-offset-4">
                    {month} {year}
                  </span>
                  .
                </p>
              </div>
              <Button
                onClick={() => navigate("/budget")}
                className="w-full sm:w-auto px-12 py-4 shadow-xl shadow-primary/20 text-base"
              >
                Initialize Budget
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CreateBudget;
