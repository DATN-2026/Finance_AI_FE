// File: src/pages/user/Dashboard.jsx
import { useEffect, useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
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
import dashboardService from "../../services/dashboardService";
import { showToast } from "../../utils/toast";

const sectionTitleClass = "text-[clamp(1.08rem,1.5vw,1.38rem)] font-semibold text-on-surface";

const tooltipStyles = {
  background: "var(--tooltip-bg)",
  border: "1px solid var(--tooltip-border)",
  borderRadius: "0.75rem",
  color: "var(--tooltip-text)",
  fontFamily: "Inter, sans-serif",
  fontSize: "12px",
};

// --- Currency Formatter ---
const formatMoney = (value) => {
  if (value === undefined || value === null) return "0 VNĐ";
  return `${Number(value).toLocaleString("vi-VN")} VNĐ`;
};

const formatMoneyCompact = (value) => {
  const absValue = Math.abs(value);
  if (absValue >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (absValue >= 1000) return `${Math.round(value / 1000)}K`;
  return `${value}`;
};

const MONTHS = [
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

// ─── Budget vs Actual component ─────────────────────────────────────────────
const BudgetVsActual = ({ data = [], onViewAll }) => {
  const [tooltip, setTooltip] = useState(null);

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

  const renderRow = (item, idx) => {
    const pct = parseFloat(item.percent);
    const barW = Math.min(pct, 100);
    const barClr = getBudgetBarColor(pct);
    const txtClr = getBudgetTextColor(pct);

    return (
      <div
        key={item.id ?? idx}
        className="group relative min-w-0 cursor-default rounded-xl px-2 py-2 transition-colors duration-150 hover:bg-surface-container-low/60"
        onMouseEnter={(e) =>
          setTooltip({
            label: item.category.name,
            spent: item.spent_amount,
            budget: item.amount,
            remaining: item.amount - item.spent_amount,
            top: e.currentTarget.offsetTop,
          })
        }
        onMouseLeave={() => setTooltip(null)}
      >
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
              style={{ backgroundColor: item.category.color }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 14 }}>
                {item.category.icon}
              </span>
            </span>
            <span className="truncate text-[0.82rem] font-medium text-on-surface">
              {item.category.name}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="whitespace-nowrap text-[0.78rem] text-on-surface">
              {formatMoney(item.spent_amount)}{" "}
              <span className="text-on-surface-variant">/ {formatMoney(item.amount)}</span>
            </span>
            <span
              className="min-w-[2.8rem] rounded-full px-1.5 py-0.5 text-center text-[0.72rem] font-bold"
              style={{
                color: txtClr,
                backgroundColor: `${barClr}18`,
              }}
            >
              {Math.round(pct)}%
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high/60">
          <div
            className="h-1.5 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${barW}%`, backgroundColor: barClr }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="relative flex min-w-0 flex-col flex-1">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className={sectionTitleClass}>Budget vs Actual</h2>
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 rounded-lg px-2 py-1 text-[0.78rem] font-medium text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
        >
          View All
          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>
            chevron_right
          </span>
        </button>
      </div>

      <div className="-mx-2 flex-1 flex flex-col justify-center">
        {data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-9 text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-4xl opacity-20 mb-2">savings</span>
            <p className="text-xs">No budgets set</p>
          </div>
        ) : (
          <div className="space-y-0.5">{data.map((item, idx) => renderRow(item, idx))}</div>
        )}
      </div>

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
  const navigate = useNavigate();
  const [chartsReady, setChartsReady] = useState(false);
  const [loading, setLoading] = useState(true);

  const [currentDate, setCurrentDate] = useState(new Date());
  const selectedMonth = currentDate.getMonth() + 1;
  const selectedYear = currentDate.getFullYear();

  const [summary, setSummary] = useState(null);
  const [balanceHistory, setBalanceHistory] = useState([]);
  const [cashflowHistory, setCashflowHistory] = useState([]);
  const [recentTx, setRecentTx] = useState([]);
  const [spendingCategories, setSpendingCategories] = useState({
    total_spending: 0,
    categories: [],
  });
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    // Delay chart initialization to wait for route transition animations to finish
    const timer = setTimeout(() => setChartsReady(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [summaryData, balanceData, cashflowData, txData, spendingData, budgetData] =
        await Promise.all([
          dashboardService.getSummary(selectedMonth, selectedYear),
          dashboardService.getBalance(selectedMonth, selectedYear),
          dashboardService.getCashflow(selectedMonth, selectedYear),
          dashboardService.getRecentTransactions(selectedMonth, selectedYear),
          dashboardService.getSpendingByCategory(selectedMonth, selectedYear),
          dashboardService.getBudgets(selectedMonth, selectedYear, 3),
        ]);

      setSummary(summaryData);
      setBalanceHistory(
        balanceData.periods.map((p) => ({
          month: `${MONTHS[p.period.month - 1].slice(0, 3)}${p.period.year.toString().slice(-2)}`,
          value: p.balance,
        })),
      );
      setCashflowHistory(
        cashflowData.periods.map((p) => ({
          month: `${MONTHS[p.period.month - 1].slice(0, 3)}${p.period.year.toString().slice(-2)}`,
          income: p.income,
          expenses: p.expenses,
        })),
      );
      setRecentTx(txData);
      setSpendingCategories(spendingData);
      setBudgets(budgetData.items);
    } catch (error) {
      showToast.error("Failed to fetch dashboard data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [selectedMonth, selectedYear]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handlePrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1));
  };

  const handleViewAll = () => {
    // Calculate first and last day of the currently selected month
    const start = new Date(selectedYear, selectedMonth - 1, 1);
    const end = new Date(selectedYear, selectedMonth, 0);

    const formatDate = (date) => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    };

    navigate("/transactions", {
      state: {
        startDate: formatDate(start),
        endDate: formatDate(end),
      },
    });
  };

  const handleViewAllBudget = () => {
    navigate("/budget", {
      state: {
        month: selectedMonth,
        year: selectedYear,
      },
    });
  };

  const summaryCards = useMemo(() => {
    if (!summary) return [];
    return [
      {
        icon: "attach_money",
        iconClass: "bg-emerald-500",
        title: "Income",
        trendText: `${summary.income.change_percent > 0 ? "+" : ""}${summary.income.change_percent}% vs last month (${formatMoney(summary.income.previous_amount)})`,
        trendClass: summary.income.trend === "up" ? "text-emerald-400" : "text-rose-400",
        trendIcon: summary.income.trend === "up" ? "trending_up" : "trending_down",
        value: formatMoney(summary.income.amount),
      },
      {
        icon: "payments",
        iconClass: "bg-rose-500",
        title: "Expenses",
        trendText: `${summary.expenses.change_percent > 0 ? "+" : ""}${summary.expenses.change_percent}% vs last month (${formatMoney(summary.expenses.previous_amount)})`,
        trendClass: summary.expenses.trend === "up" ? "text-rose-400" : "text-emerald-400",
        trendIcon: summary.expenses.trend === "up" ? "trending_up" : "trending_down",
        value: formatMoney(summary.expenses.amount),
      },
      {
        icon: "account_balance_wallet",
        iconClass: "bg-blue-500",
        title: "Balance",
        trendText: `${summary.balance.change_percent > 0 ? "+" : ""}${summary.balance.change_percent}% vs last month (${formatMoney(summary.balance.previous_amount)})`,
        trendClass: summary.balance.trend === "up" ? "text-emerald-400" : "text-rose-400",
        trendIcon: summary.balance.trend === "up" ? "trending_up" : "trending_down",
        value: formatMoney(summary.balance.amount),
      },
    ];
  }, [summary]);

  const processedSpendingData = useMemo(() => {
    const rawCategories = spendingCategories.categories || [];
    const maxDetailRows = 4;

    if (rawCategories.length <= maxDetailRows) return rawCategories;

    const visibleItems = rawCategories.slice(0, maxDetailRows - 1);
    const othersItems = rawCategories.slice(maxDetailRows - 1);
    const othersTotalExpense = othersItems.reduce((sum, item) => sum + item.total_expense, 0);
    const othersPercent = othersItems.reduce((sum, item) => sum + item.percent, 0);

    return [
      ...visibleItems,
      {
        category: {
          id: "others",
          name: "Others",
          color: "#64748b",
        },
        total_expense: othersTotalExpense,
        percent: othersPercent,
      },
    ];
  }, [spendingCategories]);

  return (
    <div
      className={`space-y-4 pb-8 transition-opacity duration-300 ${loading ? "opacity-60 pointer-events-none" : "opacity-100"}`}
    >
      <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            Dashboard
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            Managing your assets with precision
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="min-w-[140px] rounded-xl border border-outline-variant/20 bg-surface-container-lowest px-4 py-2 text-sm font-medium text-on-surface shadow-sm transition-colors hover:bg-surface-container-low">
            {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
          </button>
          <button
            onClick={handlePrevMonth}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-container-lowest text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-base">chevron_left</span>
          </button>
          <button
            onClick={handleNextMonth}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-container-lowest text-on-surface-variant shadow-sm transition-colors hover:bg-surface-container-low"
          >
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
                <p className="mt-2 break-words text-[clamp(1.55rem,2.7vw,2.2rem)] font-bold tracking-tight text-on-surface">
                  {item.value}
                </p>
                <div
                  className={`mt-2 flex items-center gap-1 text-[clamp(0.68rem,0.9vw,0.75rem)] font-medium ${item.trendClass}`}
                >
                  <span className="material-symbols-outlined text-sm">{item.trendIcon}</span>
                  <span>{item.trendText}</span>
                </div>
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
            {chartsReady && !loading ? (
              cashflowHistory.length > 0 &&
              cashflowHistory.some((d) => d.income > 0 || d.expenses > 0) ? (
                <ResponsiveContainer debounce={50} height="100%" minHeight={0} width="100%">
                  <AreaChart
                    data={cashflowHistory}
                    margin={{ top: 6, right: 12, left: 0, bottom: 4 }}
                  >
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
                    <Tooltip
                      formatter={(value) => formatMoney(value)}
                      contentStyle={tooltipStyles}
                    />
                    <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter, sans-serif" }} />
                    <Area
                      type="monotone"
                      dataKey="income"
                      fill="url(#incomeGradient)"
                      stroke="#14b8a6"
                      strokeWidth={2.2}
                      name="Income"
                    />
                    <Line
                      type="monotone"
                      dataKey="expenses"
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={false}
                      name="Expenses"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-4xl mb-2 opacity-20">
                    analytics
                  </span>
                  <p className="text-xs font-medium">No cashflow data for this period</p>
                </div>
              )
            ) : (
              <div className="h-full w-full animate-pulse rounded-lg bg-surface-container-low/30" />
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
            <div className="flex flex-col items-center justify-center py-12 text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-4xl mb-2 opacity-20">smart_toy</span>
              <p className="text-sm font-medium">AI Insights are being analyzed...</p>
            </div>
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
            {!loading ? (
              processedSpendingData.length > 0 && spendingCategories.total_spending > 0 ? (
                <>
                  <div className="flex flex-col items-center">
                    <div className="relative flex items-center justify-center">
                      <PieChart width={145} height={145}>
                        <Pie
                          data={processedSpendingData}
                          dataKey="total_expense"
                          nameKey="category.name"
                          innerRadius={50}
                          outerRadius={72}
                          paddingAngle={3}
                          isAnimationActive
                          animationDuration={900}
                        >
                          {processedSpendingData.map((entry) => (
                            <Cell
                              key={entry.category.id}
                              fill={entry.category.color}
                              stroke="none"
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-3 shadow-xl backdrop-blur-md">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span
                                      className="h-2 w-2 rounded-full"
                                      style={{ backgroundColor: data.category.color }}
                                    />
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                                      {data.category.name}
                                    </span>
                                  </div>
                                  <p className="text-sm font-extrabold text-on-surface">
                                    {formatMoney(data.total_expense)}
                                  </p>
                                  <p className="text-[10px] font-bold text-on-surface mt-0.5">
                                    {Math.round(data.percent)}% of total
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                      </PieChart>
                    </div>
                    <div className="mt-2.5 text-center">
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-on-surface">
                        Total Spent
                      </p>
                      <p className="text-[1.2rem] font-extrabold text-on-surface tracking-tight">
                        {formatMoney(spendingCategories.total_spending)}
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-3.5 py-1 -mt-16">
                    {processedSpendingData.map((item) => (
                      <div
                        key={item.category.id}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: item.category.color }}
                          />
                          <span className="truncate text-[0.85rem] font-semibold text-on-surface-variant">
                            {item.category.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[0.88rem] font-bold text-on-surface min-w-[32px] text-right">
                          {Math.round(item.percent)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center py-11 text-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-4xl mb-2 opacity-20">
                    donut_large
                  </span>
                  <p className="text-xs font-medium">No spending records</p>
                </div>
              )
            ) : (
              <div className="flex-1 flex flex-row items-center gap-8 animate-pulse">
                <div className="h-32 w-32 rounded-full bg-surface-container-low/30" />
                <div className="flex-1 space-y-3">
                  <div className="h-3 w-full rounded bg-surface-container-low/30" />
                  <div className="h-3 w-full rounded bg-surface-container-low/30" />
                  <div className="h-3 w-2/3 rounded bg-surface-container-low/30" />
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5 xl:col-span-4 flex flex-col">
          <BudgetVsActual data={budgets} onViewAll={handleViewAllBudget} />
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5 xl:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className={sectionTitleClass}>Recent Transactions</h2>
            <button
              onClick={handleViewAll}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              View All <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>

          <div className="divide-y divide-surface-container-low">
            {recentTx.length === 0 ? (
              <p className="py-8 text-center text-sm text-on-surface-variant">
                No recent transactions
              </p>
            ) : (
              recentTx.map((item) => (
                <div key={item.id} className="flex min-w-0 items-center justify-between gap-3 py-4">
                  <div className="min-w-0 flex items-center gap-3">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: item.category.color }}
                    >
                      <span className="material-symbols-outlined text-sm">
                        {item.category.icon}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-on-surface">{item.category.name}</p>
                      <p className="truncate text-xs text-on-surface-variant">
                        {item.description || "No description"} • {item.transaction_date}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-semibold ${item.type === "expense" ? "text-rose-400" : "text-emerald-400"}`}
                  >
                    {item.type === "expense" ? "-" : "+"}
                    {formatMoney(item.amount)}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="min-w-0 rounded-2xl border border-surface-container-high/50 p-5 xl:col-span-4">
          <h2 className={`${sectionTitleClass} mb-3`}>Balance</h2>
          <div className="h-72 rounded-xl border border-surface-container-high/50 bg-surface-container-lowest p-3">
            {chartsReady && !loading ? (
              balanceHistory.length > 0 && balanceHistory.some((d) => d.value !== 0) ? (
                <ResponsiveContainer debounce={50} height="100%" minHeight={0} width="100%">
                  <LineChart
                    data={balanceHistory}
                    margin={{ top: 8, right: 8, left: 0, bottom: 4 }}
                  >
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
                    <Tooltip
                      formatter={(value) => formatMoney(value)}
                      contentStyle={tooltipStyles}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#3b82f6"
                      strokeWidth={2.2}
                      dot={{ r: 2.6, strokeWidth: 1.2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-4xl mb-2 opacity-20">
                    show_chart
                  </span>
                  <p className="text-xs font-medium">No balance history available</p>
                </div>
              )
            ) : (
              <div className="h-full w-full animate-pulse rounded-lg bg-surface-container-low/30" />
            )}
          </div>
        </Card>
      </section>
    </div>
  );
};

export default Dashboard;
