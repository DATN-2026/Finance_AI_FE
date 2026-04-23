// File: src/pages/user/Dashboard.jsx
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card from "../../components/common/Card";

const summaryCards = [
  {
    icon: "attach_money",
    iconClass: "bg-emerald-500",
    title: "Income",
    trend: "-35.3% vs prev month (S$ 8,500.00)",
    trendClass: "text-red-400",
    value: "S$ 5,500.00",
  },
  {
    icon: "payments",
    iconClass: "bg-rose-500",
    title: "Expenses",
    trend: "+0.4% vs prev month (S$ 1,872.17)",
    trendClass: "text-rose-400",
    value: "S$ 1,879.39",
  },
  {
    icon: "account_balance_wallet",
    iconClass: "bg-blue-500",
    title: "Balance",
    trend: "-45.4% vs prev month (S$ 6,627.83)",
    trendClass: "text-red-400",
    value: "S$ 3,620.61",
  },
];

const cashflowData = [
  { month: "Feb", income: 5100, expenses: 1300 },
  { month: "Mar", income: 6200, expenses: 1450 },
  { month: "Apr", income: 4900, expenses: 1400 },
  { month: "May", income: 5300, expenses: 6400 },
  { month: "Jun", income: 5100, expenses: 1250 },
  { month: "Jul", income: 5050, expenses: 1200 },
  { month: "Aug", income: 5800, expenses: 1300 },
  { month: "Sep", income: 5200, expenses: 1350 },
  { month: "Oct", income: 10300, expenses: 1100 },
  { month: "Nov", income: 6600, expenses: 1200 },
  { month: "Dec", income: 8600, expenses: 1520 },
  { month: "Jan26", income: 5900, expenses: 1480 },
];

const aiInsights = [
  {
    action: "Review recent expenses",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    icon: "error",
    iconBg: "bg-rose-500/20 text-rose-500",
    text: "You've spent S$ 1,522.90 on Shopping, which is 152% over your monthly budget of S$ 1,000.00.",
    title: "Shopping Budget Exceeded",
  },
  {
    action: "View shopping history",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    icon: "warning",
    iconBg: "bg-amber-500/20 text-amber-500",
    text: "Shopping costs increased by 327% compared to your 3-month average. Consider reviewing your recent purchases.",
    title: "Unusual Shopping Spending",
  },
  {
    action: "View goals",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    icon: "check_circle",
    iconBg: "bg-emerald-500/20 text-emerald-500",
    text: "At your current savings rate of RM 3,620.61/month, you'll reach your RM 20,000.00 goal with RM 6,723.68 extra to spare!",
    title: "On Track for Save for Car Downpayment",
  },
];

const spendingByCategoryRawData = [
  { color: "#f43f5e", label: "Shopping", value: 1522.9 },
  { color: "#f59e0b", label: "Groceries", value: 109.9 },
  { color: "#3b82f6", label: "Food & Dining", value: 106.29 },
  { color: "#10b981", label: "Transportation", value: 82.5 },
  { color: "#8b5cf6", label: "Bills", value: 57.8 },
];

const spendingByCategoryData = (() => {
  const maxDetailRows = 4;
  if (spendingByCategoryRawData.length <= maxDetailRows) return spendingByCategoryRawData;

  const visibleItems = spendingByCategoryRawData.slice(0, maxDetailRows - 1);
  const othersValue = spendingByCategoryRawData
    .slice(maxDetailRows - 1)
    .reduce((sum, item) => sum + item.value, 0);

  return [
    ...visibleItems,
    { color: "#64748b", label: "Others", value: Number(othersValue.toFixed(2)) },
  ];
})();

// Budget vs Actual data — sorted by usage % DESC
const budgetRawData = [
  { icon: "shopping_bag", iconBg: "#f43f5e", label: "Shopping", spent: 1522.9, budget: 1000 },
  { icon: "local_grocery_store", iconBg: "#f59e0b", label: "Groceries", spent: 109.9, budget: 150 },
  { icon: "restaurant", iconBg: "#3b82f6", label: "Food & Dining", spent: 106.29, budget: 200 },
  { icon: "directions_car", iconBg: "#10b981", label: "Transportation", spent: 82.5, budget: 120 },
  { icon: "receipt_long", iconBg: "#8b5cf6", label: "Bills", spent: 57.8, budget: 100 },
  { icon: "sports_esports", iconBg: "#06b6d4", label: "Entertainment", spent: 34.5, budget: 80 },
];

const MAX_BUDGET_ROWS = 3;

const budgetSorted = [...budgetRawData].sort((a, b) => b.spent / b.budget - a.spent / a.budget);

const budgetVisible = budgetSorted.slice(0, MAX_BUDGET_ROWS);
const budgetOthers = budgetSorted.slice(MAX_BUDGET_ROWS);

const getBudgetBarColor = (pct) => {
  if (pct > 100) return "#ef4444";
  if (pct >= 70) return "#f59e0b";
  return "#10b981";
};
const getBudgetTextColor = (pct) => {
  if (pct > 100) return "#ef4444";
  if (pct >= 70) return "#f59e0b";
  return "#10b981";
};
const spendingByCategoryTotal = spendingByCategoryData.reduce((sum, item) => sum + item.value, 0);
const sectionTitleClass = "text-[clamp(1.08rem,1.5vw,1.38rem)] font-semibold text-on-surface";

const recentTransactions = [
  { amount: "S$ 8.99", date: "Jan 11", title: "Foodpanda last night", type: "Food & Dining" },
  { amount: "S$ 5.00", date: "Jan 10", title: "Coffee", type: "Food & Dining" },
  { amount: "S$ 15.00", date: "Jan 10", title: "Lunch", type: "Food & Dining" },
  { amount: "S$ 7.80", date: "Jan 8", title: "Koufu Lunch", type: "Food & Dining" },
  { amount: "S$ 2.00", date: "Jan 8", title: "MRT To City", type: "Transportation" },
];

const balanceData = [
  { month: "Feb", value: 4500 },
  { month: "Mar", value: 5200 },
  { month: "Apr", value: 4200 },
  { month: "May", value: -1800 },
  { month: "Jun", value: 4100 },
  { month: "Jul", value: 4300 },
  { month: "Aug", value: 4900 },
  { month: "Sep", value: 4100 },
  { month: "Oct", value: 9200 },
  { month: "Nov", value: 5100 },
  { month: "Dec", value: 7000 },
  { month: "Jan26", value: 4400 },
];

const formatMoneyCompact = (value) => {
  if (value >= 1000) return `S$${Math.round(value / 1000)}K`;
  if (value <= -1000) return `S$-${Math.round(Math.abs(value) / 1000)}K`;
  return `S$${value}`;
};

const formatMoney = (value) =>
  `S$ ${value.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const tooltipStyles = {
  background: "var(--tooltip-bg)",
  border: "1px solid var(--tooltip-border)",
  borderRadius: "0.75rem",
  color: "var(--tooltip-text)",
  fontFamily: "Inter, sans-serif",
  fontSize: "12px",
};

// ─── Budget vs Actual component ─────────────────────────────────────────────
const BudgetVsActual = () => {
  const [tooltip, setTooltip] = useState(null); // { label, spent, budget, remaining, x, y }

  const handleMouseEnter = (e, item) => {
    setTooltip({
      label: item.label,
      spent: item.spent,
      budget: item.budget,
      remaining: item.budget - item.spent,
      top: e.currentTarget.offsetTop,
    });
  };
  const handleMouseLeave = () => setTooltip(null);

  const renderRow = (item, idx) => {
    const pct = Math.round((item.spent / item.budget) * 100);
    const barW = Math.min(pct, 100); // cap bar at 100% width; overflow shown by color
    const barClr = getBudgetBarColor(pct);
    const txtClr = getBudgetTextColor(pct);

    return (
      <div
        key={item.label ?? idx}
        className="group relative min-w-0 cursor-default rounded-xl px-2 py-2 transition-colors duration-150 hover:bg-surface-container-low/60"
        onMouseEnter={(e) => handleMouseEnter(e, item)}
        onMouseLeave={handleMouseLeave}
      >
        {/* Row */}
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {/* LEFT: icon + name */}
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
              style={{ backgroundColor: item.iconBg }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 14 }}>
                {item.icon}
              </span>
            </span>
            <span className="truncate text-[0.82rem] font-medium text-on-surface">
              {item.label}
            </span>
          </div>

          {/* RIGHT: spent/budget + % */}
          <div className="flex shrink-0 items-center gap-2">
            <span className="whitespace-nowrap text-[0.78rem] text-on-surface">
              {formatMoney(item.spent)}{" "}
              <span className="text-on-surface-variant">/ {formatMoney(item.budget)}</span>
            </span>
            <span
              className="min-w-[2.8rem] rounded-full px-1.5 py-0.5 text-center text-[0.72rem] font-bold"
              style={{
                color: txtClr,
                backgroundColor: `${barClr}18`,
              }}
            >
              {pct}%
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high/60">
          <div
            className="h-1.5 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${barW}%`, backgroundColor: barClr }}
          />
        </div>
      </div>
    );
  };

  // "Others" aggregated row
  const othersRow =
    budgetOthers.length > 0
      ? (() => {
          const otherSpent = budgetOthers.reduce((s, i) => s + i.spent, 0);
          const otherBudget = budgetOthers.reduce((s, i) => s + i.budget, 0);
          return renderRow(
            {
              icon: "more_horiz",
              iconBg: "#64748b",
              label: `Others (${budgetOthers.length})`,
              spent: otherSpent,
              budget: otherBudget,
            },
            "others",
          );
        })()
      : null;

  return (
    <div className="relative flex min-w-0 flex-col">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className={sectionTitleClass}>Budget vs Actual</h2>
        <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-[0.78rem] font-medium text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface">
          View All
          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>
            chevron_right
          </span>
        </button>
      </div>

      {/* List */}
      {budgetVisible.length === 0 ? (
        // Empty state
        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant">
            <span className="material-symbols-outlined text-2xl">savings</span>
          </span>
          <p className="text-sm font-medium text-on-surface-variant">No budgets set yet</p>
          <button className="rounded-full bg-blue-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90">
            Create Budget
          </button>
        </div>
      ) : (
        <div className="-mx-2 space-y-0.5">
          {budgetVisible.map((item, idx) => renderRow(item, idx))}
          {othersRow}
        </div>
      )}

      {/* Hover tooltip — theme-aware: white in light mode, dark in dark mode */}
      {tooltip && (
        <div
          className="pointer-events-none absolute right-full mr-2 z-20 min-w-[172px] rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-3 shadow-xl"
          style={{
            fontSize: "0.75rem",
            top: `${tooltip.top}px`,
            transform: "translateY(-20%)",
          }}
        >
          <p className="mb-2 text-[0.8rem] font-semibold text-on-surface">{tooltip.label}</p>
          <div className="space-y-1.5">
            <div className="flex justify-between gap-6">
              <span className="text-on-surface-variant">Spent</span>
              <span className="font-semibold text-on-surface">{formatMoney(tooltip.spent)}</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-on-surface-variant">Budget</span>
              <span className="font-semibold text-on-surface">{formatMoney(tooltip.budget)}</span>
            </div>
            <div className="flex justify-between gap-6 border-t border-outline-variant/25 pt-1.5">
              <span className="text-on-surface-variant">Remaining</span>
              <span
                className="font-bold"
                style={{ color: tooltip.remaining >= 0 ? "#22c55e" : "#f87171" }}
              >
                {tooltip.remaining >= 0 ? "+" : ""}
                {formatMoney(tooltip.remaining)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
// ─────────────────────────────────────────────────────────────────────────────

const Dashboard = () => {
  const [chartsReady, setChartsReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setChartsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="space-y-4 pb-8">
      <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            Dashboard
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            Welcome back, Jayden
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest px-4 py-2 text-sm font-medium text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low">
            January 2026
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-container-lowest text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low">
            <span className="material-symbols-outlined text-base">chevron_left</span>
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-container-lowest text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low">
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {summaryCards.map((item) => (
          <Card
            key={item.title}
            className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[clamp(0.9rem,1.2vw,1.05rem)] font-semibold text-on-surface-variant">
                  {item.title}
                </p>
                <p className="mt-2 truncate text-[clamp(1.55rem,2.7vw,2.2rem)] font-bold tracking-tight text-on-surface">
                  {item.value}
                </p>
                <p
                  className={`mt-2 text-[clamp(0.68rem,0.9vw,0.75rem)] font-medium ${item.trendClass}`}
                >
                  {item.trend}
                </p>
              </div>
              <span
                className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-md ${item.iconClass}`}
              >
                <span className="material-symbols-outlined text-base">{item.icon}</span>
              </span>
            </div>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-4 xl:col-span-8">
          <h2 className={sectionTitleClass}>Cashflow</h2>
          <div className="mt-2 h-60 rounded-xl border border-surface-container-high/50 bg-surface-container-lowest p-3">
            {chartsReady ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <AreaChart data={cashflowData} margin={{ top: 6, right: 12, left: 0, bottom: 4 }}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="var(--chart-grid)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "var(--chart-text)", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fill: "var(--chart-text)", fontSize: 11 }}
                    tickFormatter={formatMoneyCompact}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip formatter={(value) => formatMoney(value)} contentStyle={tooltipStyles} />
                  <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter, sans-serif" }} />
                  <Area
                    type="monotone"
                    dataKey="income"
                    fill="url(#incomeGradient)"
                    stroke="#14b8a6"
                    strokeWidth={2.2}
                    name="Income"
                    isAnimationActive
                    animationDuration={900}
                  />
                  <Line
                    type="monotone"
                    dataKey="expenses"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={false}
                    name="Expenses"
                    isAnimationActive
                    animationDuration={1000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full" />
            )}
          </div>
        </Card>

        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5 xl:col-span-4 xl:row-span-2">
          <h2 className={`${sectionTitleClass} flex items-center gap-2`}>
            <span className="material-symbols-outlined text-base text-violet-500">
              auto_awesome
            </span>
            AI Insights
          </h2>
          <div className="mt-4 space-y-3">
            {aiInsights.map((item) => (
              <div key={item.title} className={`rounded-3xl border p-4 ${item.bg} ${item.border}`}>
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${item.iconBg}`}
                  >
                    <span className="material-symbols-outlined text-sm">{item.icon}</span>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[clamp(0.92rem,1.2vw,1.05rem)] font-semibold text-on-surface">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[clamp(0.75rem,0.92vw,0.85rem)] leading-relaxed text-on-surface-variant">
                      {item.text}
                    </p>
                    <button className="mt-2 rounded-full bg-surface-container-high px-4 py-1.5 text-xs font-semibold text-on-surface transition-colors hover:bg-surface-container-highest">
                      {item.action}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5 xl:col-span-4 flex flex-col">
          <div className="flex items-start justify-between gap-3 mb-6">
            <h2 className={sectionTitleClass}>Spending by Category</h2>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/90 text-white shadow-sm">
              <span className="material-symbols-outlined text-sm">pie_chart</span>
            </span>
          </div>

          <div className="flex-1 flex flex-row items-center gap-8">
            {/* Left Column: Chart + Info underneath */}
            <div className="flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <PieChart width={145} height={145}>
                  <Pie
                    data={spendingByCategoryData}
                    dataKey="value"
                    innerRadius={50}
                    outerRadius={72}
                    paddingAngle={3}
                    isAnimationActive
                    animationDuration={900}
                  >
                    {spendingByCategoryData.map((entry) => (
                      <Cell key={entry.label} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                </PieChart>
              </div>
              <div className="mt-2.5 text-center">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-on-surface">
                  Total Spent
                </p>
                <p className="text-[1.2rem] font-extrabold text-on-surface tracking-tight">
                  S$1,879.39
                </p>
              </div>
            </div>

            {/* Right Column: Vertical Legend List (Compact and Centered) */}
            <div className="flex-1 min-w-0 flex flex-col gap-3.5 py-1 -mt-16">
              {spendingByCategoryData.map((item) => {
                const percent = Math.round((item.value / spendingByCategoryTotal) * 100);
                return (
                  <div key={item.label} className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate text-[0.85rem] font-semibold text-on-surface-variant">
                        {item.label}
                      </span>
                    </div>
                    <span className="shrink-0 text-[0.88rem] font-bold text-on-surface min-w-[32px] text-right">
                      {percent}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-4 xl:col-span-4">
          <BudgetVsActual />
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5 xl:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className={sectionTitleClass}>Recent Transactions</h2>
            <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm text-on-surface-variant transition-colors hover:bg-surface-container-low">
              All <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>

          <div className="divide-y divide-surface-container-low">
            {recentTransactions.map((item) => (
              <div
                key={`${item.title}-${item.date}`}
                className="flex min-w-0 items-center justify-between gap-3 py-4"
              >
                <div className="min-w-0 flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
                    <span className="material-symbols-outlined text-sm">south</span>
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-on-surface">{item.title}</p>
                    <p className="truncate text-xs text-on-surface-variant">
                      {item.type} • {item.date}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-semibold text-rose-400">{item.amount}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5 xl:col-span-4">
          <h2 className={`${sectionTitleClass} mb-3`}>Balance</h2>
          <div className="h-72 rounded-xl border border-surface-container-high/50 bg-surface-container-lowest p-3">
            {chartsReady ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <LineChart data={balanceData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
                  <CartesianGrid
                    stroke="var(--chart-grid)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "var(--chart-text)", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    domain={[-3500, 11000]}
                    tick={{ fill: "var(--chart-text)", fontSize: 11 }}
                    tickFormatter={formatMoneyCompact}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip formatter={(value) => formatMoney(value)} contentStyle={tooltipStyles} />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2.2}
                    dot={{ r: 2.6, strokeWidth: 1.2 }}
                    isAnimationActive
                    animationDuration={950}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full" />
            )}
          </div>
        </Card>
      </section>
    </div>
  );
};

export default Dashboard;
