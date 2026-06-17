// File: src/pages/user/Budget.jsx
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Card from "../../components/common/Card";
import budgetService from "../../services/budgetService";
import { showDeleteConfirm } from "../../utils/confirm";
import { parseError } from "../../utils/error";
import { formatVND } from "../../utils/format";
import { showToast } from "../../utils/toast";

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

// Color palette synced with Dashboard
const COLORS = {
  SAFE: "#10b981",
  WARNING: "#f59e0b",
  OVER: "#ef4444",
};

const Budget = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Initialize with date from location state if available, else current date
  const [currentDate, setCurrentDate] = useState(() => {
    if (location.state?.month && location.state?.year) {
      return new Date(location.state.year, location.state.month - 1);
    }
    return new Date();
  });
  const [budgets, setBudgets] = useState([]);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const menuRef = useRef(null);

  // Pagination state
  const [pagination, setPagination] = useState({
    limit: 6,
    total: 0,
    totalPages: 0,
    currentPage: 1,
  });

  const selectedMonth = currentDate.getMonth() + 1;
  const selectedYear = currentDate.getFullYear();

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const offset = (pagination.currentPage - 1) * pagination.limit;
      const [budgetsData, overviewData] = await Promise.all([
        budgetService.getBudgets(selectedMonth, selectedYear, pagination.limit, offset),
        budgetService.getOverview(selectedMonth, selectedYear),
      ]);

      setBudgets(budgetsData.items);
      setOverview(overviewData);
      setPagination((prev) => ({
        ...prev,
        total: budgetsData.meta.total,
        totalPages: budgetsData.meta.total_pages,
      }));
    } catch (error) {
      console.error("fetchData error:", error);
      showToast.error("Failed to load budget data");
    } finally {
      setLoading(false);
      setIsInitialLoad(false);
    }
  }, [selectedMonth, selectedYear, pagination.currentPage, pagination.limit]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Click outside menu listener
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpenId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handlePrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
    }
  };

  const handleDelete = (budget) => {
    setMenuOpenId(null);
    showDeleteConfirm({
      itemName: `Budget for ${budget.category?.name}`,
      onConfirm: async () => {
        try {
          await budgetService.deleteBudget(budget.id);
          showToast.success("Budget deleted successfully");
          fetchData(); // Refresh both list and overview
        } catch (error) {
          showToast.error(parseError(error, "Failed to delete budget"));
        }
      },
    });
  };

  const handleUpdate = (budget) => {
    setMenuOpenId(null);
    navigate(`/budget/update/${budget.id}`, { state: { budget } });
  };

  // Progress Ring Calculation
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const usagePercent = overview?.usage_percent || 0;
  const dashOffset = circumference - (Math.min(usagePercent, 100) / 100) * circumference;

  const ringColor =
    usagePercent >= 100 ? COLORS.OVER : usagePercent >= 80 ? COLORS.WARNING : COLORS.SAFE;

  return (
    <div className="space-y-12 pb-40">
      {/* Header & Date Picker */}
      <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            Budgets
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            Track planned and actual spending for {MONTHS[selectedMonth - 1]} {selectedYear}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest px-4 py-2 text-sm font-medium text-on-surface shadow-sm transition-colors hover:bg-surface-container-low">
            {MONTHS[selectedMonth - 1]} {selectedYear}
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

      {/* Summary Section */}
      <section className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <Card
          className={`col-span-1 flex flex-col items-center justify-between gap-8 rounded-xl border-0 bg-surface-container-low p-6 sm:flex-row sm:items-center sm:gap-4 md:p-10 xl:col-span-7 transition-all duration-300 ${
            isInitialLoad
              ? "animate-pulse"
              : loading
                ? "opacity-50 pointer-events-none"
                : "opacity-100"
          }`}
        >
          <div className="w-full space-y-8 sm:w-auto">
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">
                Total Monthly Budget
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="tabular-nums text-4xl font-black tracking-tight text-on-surface">
                  {formatVND(overview?.total_budget).split(" ")[0]}
                </span>
                <span className="text-sm font-bold text-on-surface-variant">VNĐ</span>
              </div>
            </div>

            <div className="flex gap-8 md:gap-16">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">
                  Spent
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="tabular-nums text-2xl font-extrabold tracking-tight text-primary">
                    {formatVND(overview?.total_spent).split(" ")[0]}
                  </span>
                  <span className="text-[10px] font-bold text-primary opacity-60">VNĐ</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant">
                  Remaining
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="tabular-nums text-2xl font-extrabold tracking-tight"
                    style={{ color: (overview?.remaining || 0) >= 0 ? COLORS.SAFE : COLORS.OVER }}
                  >
                    {(overview?.remaining || 0) < 0 ? "-" : ""}
                    {formatVND(overview?.remaining).split(" ")[0]}
                  </span>
                  <span
                    className="text-[10px] font-bold opacity-60"
                    style={{ color: (overview?.remaining || 0) > 0 ? COLORS.SAFE : COLORS.OVER }}
                  >
                    VNĐ
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              {overview?.over_budget_categories_count > 0 ? (
                <div
                  className="inline-flex items-center gap-2 rounded-xl border border-error/10 px-3 py-1.5 text-[11px] font-bold shadow-sm transition-all hover:shadow-md"
                  style={{ backgroundColor: `${COLORS.OVER}15`, color: COLORS.OVER }}
                >
                  <span className="material-symbols-outlined text-[16px] leading-none">
                    warning
                  </span>
                  <span>{overview.over_budget_categories_count} categories over budget</span>
                </div>
              ) : (
                <div
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/10 px-3 py-1.5 text-[11px] font-bold shadow-sm transition-all hover:shadow-md"
                  style={{ backgroundColor: `${COLORS.SAFE}15`, color: COLORS.SAFE }}
                >
                  <span className="material-symbols-outlined text-[16px] leading-none">
                    check_circle
                  </span>
                  <span>All budgets are within limits</span>
                </div>
              )}
            </div>
          </div>

          <div className="relative h-32 w-32 shrink-0 md:h-48 md:w-48">
            <svg
              className="h-full w-full -rotate-90 transition-transform duration-500"
              viewBox="0 0 192 192"
            >
              <circle
                cx="96"
                cy="96"
                fill="transparent"
                r="88"
                stroke="var(--md-sys-color-surface-container-highest)"
                strokeWidth="10"
                opacity="0.3"
              />
              <circle
                cx="96"
                cy="96"
                fill="transparent"
                r="88"
                stroke={ringColor}
                strokeDasharray={circumference}
                strokeDashoffset={loading ? circumference : dashOffset}
                strokeLinecap="round"
                strokeWidth="10"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-2xl font-black tracking-tighter md:text-4xl"
                style={{ color: ringColor }}
              >
                {loading ? "..." : `${Math.round(usagePercent)}%`}
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-on-surface-variant">
                Utilized
              </span>
            </div>
          </div>
        </Card>

        <Link
          className="col-span-1 flex min-h-[20rem] w-full flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low p-8 transition-all duration-300 hover:border-primary/50 hover:bg-surface-container-lowest xl:col-span-5"
          to="/budget/create"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant shadow-sm transition-colors hover:text-primary">
            <span className="material-symbols-outlined text-3xl">add</span>
          </div>
          <span className="font-bold text-on-surface-variant transition-colors hover:text-primary">
            Create New Budget
          </span>
        </Link>
      </section>

      {/* Budget Cards Grid */}
      <div
        className={`transition-all duration-300 ${loading && !isInitialLoad ? "opacity-50 pointer-events-none" : "opacity-100"}`}
      >
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {isInitialLoad
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-64 animate-pulse rounded-[1.5rem] bg-surface-container-low"
                />
              ))
            : budgets.map((item) => {
                const percent = parseFloat(item.percent);
                const isOver = item.status === "over" || percent >= 100;
                const isNear = percent >= 80 && percent < 100;

                let note = "Good pacing this month";
                let noteColor = COLORS.SAFE;
                let statusIcon = null;

                if (isOver) {
                  note = "Over budget";
                  noteColor = COLORS.OVER;
                  statusIcon = "warning";
                } else if (isNear) {
                  note = `Near limit: ${Math.round(percent)}% reached`;
                  noteColor = COLORS.WARNING;
                  statusIcon = "error";
                }

                return (
                  <Card
                    key={item.id}
                    className="group ambient-shadow relative rounded-[1.5rem] border border-surface-container-high/50 bg-surface-container-lowest p-5 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl dark:border-white/5 dark:bg-[#121214] dark:hover:border-primary/30 dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                    style={{
                      "--glow-color": `${item.category.color}33`,
                    }}
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm"
                        style={{ backgroundColor: item.category.color }}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {item.category.icon}
                        </span>
                      </div>
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setMenuOpenId(menuOpenId === item.id ? null : item.id);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-surface-container"
                        >
                          <span className="material-symbols-outlined text-[18px]">more_vert</span>
                        </button>
                        {menuOpenId === item.id && (
                          <div
                            ref={menuRef}
                            className="absolute right-0 z-20 mt-2 w-32 overflow-hidden rounded-xl border border-surface-container-high bg-surface-container-lowest p-0 shadow-lg"
                          >
                            <button
                              onClick={() => handleUpdate(item)}
                              className="w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface-container-low"
                              type="button"
                            >
                              Update
                            </button>
                            <button
                              onClick={() => handleDelete(item)}
                              className="w-full px-4 py-2.5 text-left text-sm text-error transition-colors hover:bg-error-container/40"
                              type="button"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <h4 className="text-base font-semibold text-on-surface">
                      {item.category.name}
                    </h4>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span
                        className="text-2xl font-black tracking-tight"
                        style={{ color: isOver ? COLORS.OVER : "inherit" }}
                      >
                        {formatVND(item.spent_amount).split(" ")[0]}
                      </span>
                      <span
                        className="text-[10px] font-bold opacity-60"
                        style={{ color: isOver ? COLORS.OVER : "inherit" }}
                      >
                        VNĐ
                      </span>
                      <span className="ml-1 text-[10px] font-bold text-on-surface-variant opacity-60">
                        / {formatVND(item.amount)}
                      </span>
                    </div>
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${Math.min(percent, 100)}%`,
                          backgroundColor: isOver
                            ? COLORS.OVER
                            : isNear
                              ? COLORS.WARNING
                              : COLORS.SAFE,
                        }}
                      />
                    </div>
                    <p
                      className="mt-3 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider"
                      style={{ color: noteColor }}
                    >
                      {statusIcon && (
                        <span className="material-symbols-outlined text-[14px]">{statusIcon}</span>
                      )}
                      {note}
                    </p>
                  </Card>
                );
              })}
        </section>

        {/* Empty State */}
        {!isInitialLoad && budgets.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-6xl opacity-10 mb-4">savings</span>
            <p className="text-lg font-medium">No budgets found for this month</p>
            <p className="text-sm opacity-60">Create a budget to start tracking your goals</p>
          </div>
        )}

        {/* Pagination UI - Simplified */}
        {!isInitialLoad && pagination.totalPages > 1 && (
          <section className="mt-8 flex items-center justify-between border-t border-surface-container-high pt-6">
            <span className="text-xs font-medium text-on-surface-variant">
              Showing {budgets.length} of {pagination.total} budgets
            </span>
            <div
              className={`flex items-center gap-2 ${loading ? "opacity-30 pointer-events-none" : ""}`}
            >
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                className={`flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant/30 transition-all ${
                  pagination.currentPage === 1
                    ? "opacity-30 cursor-not-allowed text-on-surface-variant"
                    : "text-on-surface-variant hover:bg-surface-container shadow-sm"
                }`}
                disabled={pagination.currentPage === 1}
              >
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: pagination.totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePageChange(idx + 1)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      pagination.currentPage === idx + 1
                        ? "bg-primary text-white shadow-md"
                        : "text-on-surface-variant hover:bg-surface-container"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                className={`flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant/30 transition-all ${
                  pagination.currentPage === pagination.totalPages
                    ? "opacity-30 cursor-not-allowed text-on-surface-variant"
                    : "text-on-surface-variant hover:bg-surface-container shadow-sm"
                }`}
                disabled={pagination.currentPage === pagination.totalPages}
              >
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Budget;
