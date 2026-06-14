import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AdminDateInput,
  AdminMetricCard,
  AdminNotice,
  AdminPageHeader,
  AdminPanel,
  AdminSectionHeader,
} from "../../components/admin/AdminUi";
import adminDashboardService from "../../services/adminDashboardService";
import { formatAdminLatency, formatAdminNumber, getAdminItems } from "../../utils/admin";
import { parseError } from "../../utils/error";

const createBlockState = (data = null) => ({ data, error: "", loading: true });

const toDateInputValue = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getDefaultRange = () => {
  const now = new Date();
  return {
    end_date: toDateInputValue(new Date(now.getFullYear(), now.getMonth() + 1, 0)),
    start_date: toDateInputValue(new Date(now.getFullYear(), now.getMonth(), 1)),
  };
};

const formatMoney = (value) => `${formatAdminNumber(value)} VND`;

const tooltipStyle = {
  background: "rgba(15, 23, 42, 0.96)",
  border: "1px solid rgba(148, 163, 184, 0.24)",
  borderRadius: "16px",
  color: "#e2e8f0",
  fontSize: "12px",
};

const AdminDashboard = () => {
  const [filters, setFilters] = useState(getDefaultRange);
  const [blocks, setBlocks] = useState({
    financialTrend: createBlockState([]),
    overview: createBlockState(null),
    topUsers: createBlockState([]),
    userGrowth: createBlockState([]),
  });
  const requestIdRef = useRef(0);

  const dateError = useMemo(() => {
    if (!filters.start_date || !filters.end_date)
      return "Both start date and end date are required.";
    if (filters.start_date > filters.end_date)
      return "Start date must be before or equal to end date.";
    return "";
  }, [filters.end_date, filters.start_date]);

  const fetchDashboard = useCallback(async () => {
    if (dateError) return;

    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    setBlocks((prev) => ({
      financialTrend: { ...prev.financialTrend, error: "", loading: true },
      overview: { ...prev.overview, error: "", loading: true },
      topUsers: { ...prev.topUsers, error: "", loading: true },
      userGrowth: { ...prev.userGrowth, error: "", loading: true },
    }));

    const params = {
      end_date: filters.end_date,
      start_date: filters.start_date,
    };

    const results = await Promise.allSettled([
      adminDashboardService.getOverview(params),
      adminDashboardService.getUserGrowth(params),
      adminDashboardService.getFinancialTrend(params),
      adminDashboardService.getTopUsers({ ...params, limit: 3 }),
    ]);

    if (requestIdRef.current !== requestId) return;

    const [overview, userGrowth, financialTrend, topUsers] = results;

    setBlocks({
      financialTrend:
        financialTrend.status === "fulfilled"
          ? { data: getAdminItems(financialTrend.value), error: "", loading: false }
          : {
              data: [],
              error: parseError(financialTrend.reason, "Failed to load financial trend."),
              loading: false,
            },
      overview:
        overview.status === "fulfilled"
          ? { data: overview.value, error: "", loading: false }
          : {
              data: null,
              error: parseError(overview.reason, "Failed to load overview."),
              loading: false,
            },
      topUsers:
        topUsers.status === "fulfilled"
          ? { data: getAdminItems(topUsers.value), error: "", loading: false }
          : {
              data: [],
              error: parseError(topUsers.reason, "Failed to load top users."),
              loading: false,
            },
      userGrowth:
        userGrowth.status === "fulfilled"
          ? { data: getAdminItems(userGrowth.value), error: "", loading: false }
          : {
              data: [],
              error: parseError(userGrowth.reason, "Failed to load user growth."),
              loading: false,
            },
    });
  }, [dateError, filters.end_date, filters.start_date]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      fetchDashboard();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [fetchDashboard]);

  const overview = blocks.overview.data || {};
  const userSummary = overview.users || {};
  const transactionSummary = overview.transactions || {};
  const aiSummary = overview.ai_requests || {};
  const userGrowthData = blocks.userGrowth.data;
  const financialTrendData = blocks.financialTrend.data;
  const topUsersData = blocks.topUsers.data;

  const successRate = useMemo(() => {
    const total = Number(aiSummary.total || 0);
    if (!total) return "0%";
    return `${Math.round((Number(aiSummary.success || 0) / total) * 100)}%`;
  }, [aiSummary.success, aiSummary.total]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminPageHeader
        eyebrow="System Operations"
        subtitle="Read-only operational snapshot for user growth, transaction activity, AI request health, and top active users."
        title="Admin Command Center"
        actions={
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <AdminDateInput
                label="Start"
                name="start_date"
                onChange={handleFilterChange}
                value={filters.start_date}
              />
              <AdminDateInput
                label="End"
                name="end_date"
                onChange={handleFilterChange}
                value={filters.end_date}
              />
              <button
                className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={Boolean(dateError)}
                onClick={fetchDashboard}
                type="button"
              >
                Refresh
              </button>
            </div>
            {dateError ? (
              <p className="mt-3 px-1 text-xs font-bold text-amber-200">{dateError}</p>
            ) : null}
          </div>
        }
      />

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <AdminMetricCard
          accent="blue"
          icon="groups"
          label="Total Users"
          sublabel={`${formatAdminNumber(userSummary.new_in_range)} new in range`}
          value={blocks.overview.loading ? "..." : formatAdminNumber(userSummary.total)}
        />
        <AdminMetricCard
          accent="emerald"
          icon="verified_user"
          label="Active Users"
          sublabel={`${formatAdminNumber(userSummary.inactive)} inactive`}
          value={blocks.overview.loading ? "..." : formatAdminNumber(userSummary.active)}
        />
        <AdminMetricCard
          accent="slate"
          icon="payments"
          label="Transaction Volume"
          sublabel={`${formatAdminNumber(transactionSummary.active_transaction_count)} active transactions`}
          value={blocks.overview.loading ? "..." : formatMoney(transactionSummary.income)}
        />
        <AdminMetricCard
          accent="red"
          icon="trending_down"
          label="Expenses"
          sublabel={`${formatAdminNumber(transactionSummary.deleted_transaction_count)} deleted transactions`}
          value={blocks.overview.loading ? "..." : formatMoney(transactionSummary.expenses)}
        />
        <AdminMetricCard
          accent="blue"
          icon="smart_toy"
          label="AI Requests"
          sublabel={`${successRate} success rate`}
          value={blocks.overview.loading ? "..." : formatAdminNumber(aiSummary.total)}
        />
        <AdminMetricCard
          accent="emerald"
          icon="check_circle"
          label="AI Success"
          sublabel={`${formatAdminNumber(aiSummary.failed)} failed`}
          value={blocks.overview.loading ? "..." : formatAdminNumber(aiSummary.success)}
        />
        <AdminMetricCard
          accent="amber"
          icon="rule"
          label="Partial Requests"
          sublabel="Needs operator attention"
          value={blocks.overview.loading ? "..." : formatAdminNumber(aiSummary.partial)}
        />
        <AdminMetricCard
          accent="slate"
          icon="speed"
          label="Avg Latency"
          sublabel="AI response time"
          value={blocks.overview.loading ? "..." : formatAdminLatency(aiSummary.avg_latency_ms)}
        />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <AdminPanel className="p-6 xl:col-span-5">
          <AdminSectionHeader eyebrow="Growth" title="User Registrations" />
          <div className="mt-6 h-[320px]">
            {blocks.userGrowth.loading || blocks.userGrowth.error || userGrowthData.length === 0 ? (
              <AdminNotice
                error={blocks.userGrowth.error}
                loading={blocks.userGrowth.loading}
                message={`No user registrations found for ${filters.start_date} to ${filters.end_date}.`}
              />
            ) : (
              <ResponsiveContainer height="100%" width="100%">
                <BarChart data={userGrowthData} margin={{ bottom: 4, left: -12, right: 8, top: 8 }}>
                  <CartesianGrid
                    stroke="rgba(148, 163, 184, 0.12)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} />
                  <YAxis
                    allowDecimals={false}
                    stroke="#94a3b8"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    cursor={{ fill: "rgba(59, 130, 246, 0.08)" }}
                  />
                  <Bar
                    dataKey="new_users"
                    fill="#60a5fa"
                    name="New users"
                    radius={[10, 10, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </AdminPanel>

        <AdminPanel className="p-6 xl:col-span-7">
          <AdminSectionHeader
            eyebrow="Financial Activity"
            title="Income, Expenses, and Transaction Count"
          />
          <div className="mt-6 h-[320px]">
            {blocks.financialTrend.loading ||
            blocks.financialTrend.error ||
            financialTrendData.length === 0 ? (
              <AdminNotice
                error={blocks.financialTrend.error}
                loading={blocks.financialTrend.loading}
                message={`No financial trend data found for ${filters.start_date} to ${filters.end_date}.`}
              />
            ) : (
              <ResponsiveContainer height="100%" width="100%">
                <AreaChart
                  data={financialTrendData}
                  margin={{ bottom: 4, left: 0, right: 12, top: 8 }}
                >
                  <defs>
                    <linearGradient id="adminIncomeGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#34d399" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="adminExpenseGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#fb7185" stopOpacity={0.24} />
                      <stop offset="100%" stopColor="#fb7185" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="rgba(148, 163, 184, 0.12)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} />
                  <YAxis
                    stroke="#94a3b8"
                    tick={{ fontSize: 11 }}
                    tickFormatter={(value) => `${Math.round(Number(value) / 1000)}K`}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value, name) => [formatAdminNumber(value), name]}
                  />
                  <Area
                    dataKey="income"
                    fill="url(#adminIncomeGradient)"
                    name="Income"
                    stroke="#34d399"
                    strokeWidth={2.4}
                    type="monotone"
                  />
                  <Area
                    dataKey="expenses"
                    fill="url(#adminExpenseGradient)"
                    name="Expenses"
                    stroke="#fb7185"
                    strokeWidth={2.4}
                    type="monotone"
                  />
                  <Line
                    dataKey="transaction_count"
                    dot={false}
                    name="Transactions"
                    stroke="#fbbf24"
                    strokeWidth={2}
                    type="monotone"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </AdminPanel>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <AdminPanel className="p-6 xl:col-span-5">
          <AdminSectionHeader eyebrow="AI Health" title="Request Status Mix" />
          {blocks.overview.loading || blocks.overview.error ? (
            <div className="mt-6">
              <AdminNotice error={blocks.overview.error} loading={blocks.overview.loading} />
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {[
                { color: "bg-emerald-400", label: "Success", value: aiSummary.success },
                { color: "bg-red-400", label: "Failed", value: aiSummary.failed },
                { color: "bg-amber-300", label: "Partial", value: aiSummary.partial },
              ].map((item) => {
                const total = Number(aiSummary.total || 0);
                const percent = total ? Math.round((Number(item.value || 0) / total) * 100) : 0;
                return (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-200">{item.label}</span>
                      <span className="font-black text-white">{percent}%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </AdminPanel>

        <AdminPanel className="overflow-hidden xl:col-span-7">
          <div className="p-6">
            <AdminSectionHeader eyebrow="Power Users" title="Top Active AI Users" />
          </div>
          {blocks.topUsers.loading || blocks.topUsers.error || topUsersData.length === 0 ? (
            <div className="px-6 pb-6">
              <AdminNotice
                error={blocks.topUsers.error}
                loading={blocks.topUsers.loading}
                message={`No top users found for ${filters.start_date} to ${filters.end_date}.`}
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead className="border-y border-white/10 bg-white/[0.035] text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                  <tr>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4 text-right">AI Requests</th>
                    <th className="px-6 py-4 text-right">Transactions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {topUsersData.map((user) => (
                    <tr className="transition-colors hover:bg-white/[0.04]" key={user.user_id}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-400/15 text-sm font-black text-blue-100 ring-1 ring-blue-300/20">
                            {(user.name || user.email || "U").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-black text-white">{user.name || "Unnamed user"}</p>
                            <p className="mt-1 text-xs text-slate-400">
                              {user.email || "No email"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-black text-blue-200">
                        {formatAdminNumber(user.ai_request_count)}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-black text-emerald-200">
                        {formatAdminNumber(user.transaction_count)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </AdminPanel>
      </section>
    </div>
  );
};

export default AdminDashboard;
