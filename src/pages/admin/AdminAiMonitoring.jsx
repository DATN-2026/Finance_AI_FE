import { useCallback, useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  AdminActionMenu,
  AdminDateInput,
  AdminDrawer,
  AdminMetricCard,
  AdminNotice,
  AdminPageHeader,
  AdminPagination,
  AdminPanel,
  AdminSelect,
  AdminStatusBadge,
  AdminTextInput,
} from "../../components/admin/AdminUi";
import { AdminUserSearch } from "../../components/admin/AdminUserSearch";
import useDebouncedValue from "../../hooks/useDebouncedValue";
import adminAiMonitorService from "../../services/adminAiMonitorService";
import {
  formatAdminCodeLabel,
  formatAdminDateTime,
  formatAdminErrorMessage,
  formatAdminErrorType,
  formatAdminLatency,
  formatAdminNumber,
  getAdminItems,
  getAdminMeta,
} from "../../utils/admin";
import { showConfirm } from "../../utils/confirm";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";

const getDefaultDateRange = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const format = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate(),
    ).padStart(2, "0")}`;

  return { end_date: format(end), start_date: format(start) };
};

const defaultRequestFilters = {
  intent: "",
  limit: 10,
  model: "",
  offset: 0,
  status: "",
  user_id: "",
};

const ADMIN_INTENT_OPTIONS = [
  "transaction_batch",
  "financial_question",
  "greeting",
  "unknown",
];


const tooltipStyle = {
  background: "rgba(15, 23, 42, 0.96)",
  border: "1px solid rgba(148, 163, 184, 0.24)",
  borderRadius: "16px",
  color: "#e2e8f0",
  fontSize: "12px",
};

const getRequestId = (request) =>
  request?.message_id || request?.id || request?.messageId || request?.message?.id || "";

const AdminAiMonitoring = () => {
  const [dateRange, setDateRange] = useState(getDefaultDateRange);
  const [requestFilters, setRequestFilters] = useState(defaultRequestFilters);
  const [overviewState, setOverviewState] = useState({ data: null, error: "", loading: true });
  const [requestsState, setRequestsState] = useState({ data: null, error: "", loading: true });
  const [errorsState, setErrorsState] = useState({ data: null, error: "", loading: true });
  const [selectedMessageId, setSelectedMessageId] = useState("");
  const [detailState, setDetailState] = useState({ data: null, error: "", loading: false });
  const [mutationAction, setMutationAction] = useState("");
  const [isTechDetailsOpen, setTechDetailsOpen] = useState(false);

  const requestItems = getAdminItems(requestsState.data);
  const errorItems = getAdminItems(errorsState.data);
  const requestMeta = getAdminMeta(requestsState.data, requestFilters.limit);
  const overview = overviewState.data || {};
  const debouncedModel = useDebouncedValue(requestFilters.model);
  const debouncedUserId = useDebouncedValue(requestFilters.user_id);

  const dateParams = useMemo(
    () => ({ end_date: dateRange.end_date, start_date: dateRange.start_date }),
    [dateRange],
  );

  const requestParams = useMemo(() => {
    const params = {
      ...dateParams,
      limit: requestFilters.limit,
      offset: requestFilters.offset,
    };
    if (requestFilters.status) params.status = requestFilters.status;
    if (requestFilters.intent) params.intent = requestFilters.intent;
    if (debouncedModel) params.model = debouncedModel;
    if (debouncedUserId) params.user_id = debouncedUserId;
    return params;
  }, [
    dateParams,
    debouncedModel,
    debouncedUserId,
    requestFilters.intent,
    requestFilters.limit,
    requestFilters.offset,
    requestFilters.status,
  ]);

  const fetchOverview = useCallback(async () => {
    setOverviewState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminAiMonitorService.getOverview(dateParams);
      setOverviewState({ data, error: "", loading: false });
    } catch (error) {
      setOverviewState({
        data: null,
        error: parseError(error, "Failed to load AI overview."),
        loading: false,
      });
    }
  }, [dateParams]);

  const fetchRequests = useCallback(async () => {
    setRequestsState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminAiMonitorService.getRequests(requestParams);
      setRequestsState({ data, error: "", loading: false });
    } catch (error) {
      setRequestsState({
        data: null,
        error: parseError(error, "Failed to load AI requests."),
        loading: false,
      });
    }
  }, [requestParams]);

  const fetchErrors = useCallback(async () => {
    setErrorsState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminAiMonitorService.getErrors({ ...dateParams, limit: 10, offset: 0 });
      setErrorsState({ data, error: "", loading: false });
    } catch (error) {
      setErrorsState({
        data: null,
        error: parseError(error, "Failed to load AI error groups."),
        loading: false,
      });
    }
  }, [dateParams]);

  useEffect(() => {
    const timer = window.setTimeout(fetchOverview, 0);

    return () => window.clearTimeout(timer);
  }, [fetchOverview]);

  useEffect(() => {
    const timer = window.setTimeout(fetchErrors, 0);

    return () => window.clearTimeout(timer);
  }, [fetchErrors]);

  useEffect(() => {
    const timer = window.setTimeout(fetchRequests, 0);

    return () => window.clearTimeout(timer);
  }, [fetchRequests]);

  const handleDeleteRequestLog = (request) => {
    const requestId = getRequestId(request);
    if (!requestId) return;

    showConfirm({
      title: "Delete AI Request Log?",
      message: `Are you sure you want to delete this log?`,
      confirmText: "Delete",
      confirmButtonColor: "#dc2626",
      onConfirm: async () => {
        setMutationAction("delete");
        try {
          const result = await adminAiMonitorService.deleteRequestLog(requestId);
          showToast.success(result.message);
          fetchRequests();
        } catch (error) {
          showToast.error(parseError(error, "Failed to delete AI request log."));
        } finally {
          setMutationAction("");
        }
      },
    });
  };

  const fetchDetail = useCallback(async () => {
    if (!selectedMessageId) return;
    setDetailState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminAiMonitorService.getRequestById(selectedMessageId);
      setDetailState({ data, error: "", loading: false });
    } catch (error) {
      setDetailState({
        data: null,
        error: parseError(error, "Failed to load AI request detail."),
        loading: false,
      });
    }
  }, [selectedMessageId]);

  useEffect(() => {
    const timer = window.setTimeout(fetchDetail, 0);
    return () => window.clearTimeout(timer);
  }, [fetchDetail]);

  const chartData = useMemo(
    () => [
      { count: overview.success_count || 0, name: "Success" },
      { count: overview.failed_count || 0, name: "Failed" },
      { count: overview.partial_count || 0, name: "Partial" },
    ],
    [overview.failed_count, overview.partial_count, overview.success_count],
  );

  const updateDate = (name, value) => {
    setDateRange((prev) => ({ ...prev, [name]: value }));
    setRequestFilters((prev) => ({ ...prev, offset: 0 }));
  };

  const updateRequestFilter = (name, value) => {
    setRequestFilters((prev) => ({ ...prev, [name]: value, offset: 0 }));
  };

  const detail = detailState.data;

  const closeDetailDrawer = useCallback(() => {
    setSelectedMessageId("");
    setTechDetailsOpen(false);
  }, []);

  const renderMarkdownText = (text) => {
    if (!text) return "N/A";
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-bold text-blue-300">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const renderParsedValue = (val, propName = "") => {
    if (val === null || val === undefined) return "N/A";
    if (typeof val !== "object") return String(val);

    if (propName === "rejected_actions" && Array.isArray(val)) {
      if (val.length === 0) return <span className="text-slate-500 italic">Empty</span>;
      return (
        <span className="font-bold text-red-400">
          {val.map((item) => formatAdminCodeLabel(item.reason || "unknown")).join(", ")}
        </span>
      );
    }

    if (Array.isArray(val)) {
      if (val.length === 0) return <span className="text-slate-500 italic">Empty</span>;
      return (
        <div className="mt-2 space-y-2">
          {val.map((item, idx) => (
            <div key={idx} className="rounded-lg border border-white/5 bg-slate-900/50 p-3">
              {typeof item === "object" && item !== null ? (
                <div className="space-y-1">
                  {Object.entries(item).map(([k, v]) => (
                    <div key={k} className="text-sm">
                      <span className="capitalize text-slate-400">{k.replace(/_/g, " ")}:</span>{" "}
                      <span className="font-medium text-slate-200">{String(v)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                String(item)
              )}
            </div>
          ))}
        </div>
      );
    }

    const keys = Object.keys(val);
    if (keys.length === 0) return <span className="text-slate-500 italic">Empty</span>;
    return (
      <div className="mt-1 space-y-1">
        {Object.entries(val).map(([subK, subV]) => (
          <div key={subK} className="text-sm">
            <span className="capitalize text-slate-400">{subK.replace(/_/g, " ")}:</span>{" "}
            <span className="font-medium text-slate-200">
              {typeof subV === "object" ? JSON.stringify(subV) : String(subV)}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminPageHeader
        eyebrow="AI Reliability"
        subtitle="Monitor request volume, status mix, latency, repeated error groups, and inspect individual AI request metadata end-to-end."
        title="AI Request Monitoring"
        actions={
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <AdminDateInput
                label="Start"
                name="start_date"
                onChange={(event) => updateDate("start_date", event.target.value)}
                value={dateRange.start_date}
              />
              <AdminDateInput
                label="End"
                name="end_date"
                onChange={(event) => updateDate("end_date", event.target.value)}
                value={dateRange.end_date}
              />
              <button
                className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400"
                onClick={() => {
                  fetchOverview();
                  fetchRequests();
                  fetchErrors();
                }}
                type="button"
              >
                Refresh
              </button>
            </div>
          </div>
        }
      />

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
        <AdminMetricCard
          accent="blue"
          icon="smart_toy"
          label="Requests"
          sublabel="Total in range"
          value={overviewState.loading ? "..." : formatAdminNumber(overview.total_requests)}
        />
        <AdminMetricCard
          accent="emerald"
          icon="check_circle"
          label="Success"
          sublabel="Completed responses"
          value={overviewState.loading ? "..." : formatAdminNumber(overview.success_count)}
        />
        <AdminMetricCard
          accent="red"
          icon="error"
          label="Failed"
          sublabel="Failed/error status"
          value={overviewState.loading ? "..." : formatAdminNumber(overview.failed_count)}
        />
        <AdminMetricCard
          accent="amber"
          icon="rule"
          label="Partial"
          sublabel="Partial responses"
          value={overviewState.loading ? "..." : formatAdminNumber(overview.partial_count)}
        />
        <AdminMetricCard
          accent="slate"
          icon="speed"
          label="Avg Latency"
          sublabel="Mean response time"
          value={overviewState.loading ? "..." : formatAdminLatency(overview.avg_latency_ms)}
        />
        {/* <AdminMetricCard
          accent="amber"
          icon="network_check"
          label="P95 Latency"
          sublabel="Tail latency"
          value={overviewState.loading ? "..." : formatAdminLatency(overview.p95_latency_ms)}
        /> */}
      </section>

      <section className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <AdminPanel className="flex h-[420px] flex-col p-6 xl:col-span-5">
          <p className="text-[10px] font-black uppercase tracking-[0.28em] text-blue-200">
            Status Mix
          </p>
          <h2 className="mt-2 text-lg font-black text-white">AI Request Health</h2>
          <div className="mt-6 min-h-0 flex-1">
            {overviewState.loading || overviewState.error ? (
              <AdminNotice
                error={overviewState.error}
                loading={overviewState.loading}
                minHeight="min-h-full"
              />
            ) : (
              <ResponsiveContainer height="100%" width="100%">
                <BarChart data={chartData} margin={{ bottom: 4, left: -12, right: 8, top: 8 }}>
                  <CartesianGrid
                    stroke="rgba(148, 163, 184, 0.12)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} />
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
                  <Bar dataKey="count" fill="#60a5fa" name="Requests" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </AdminPanel>

        <AdminPanel className="flex h-[420px] flex-col overflow-hidden xl:col-span-7">
          <div className="shrink-0 p-6">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-red-200">
              Error Groups
            </p>
            <h2 className="mt-2 text-lg font-black text-white">Repeated Failure Patterns</h2>
          </div>
          {errorsState.loading || errorsState.error || errorItems.length === 0 ? (
            <div className="min-h-0 flex-1 p-6 pt-0">
              <AdminNotice
                error={errorsState.error}
                loading={errorsState.loading}
                message="No AI error groups found for the selected date range."
                minHeight="min-h-full"
              />
            </div>
          ) : (
            <div className="min-h-0 flex-1 divide-y divide-white/10 overflow-y-auto app-scrollbar">
              {errorItems.map((item) => (
                <div
                  className="grid grid-cols-1 gap-3 p-6 md:grid-cols-[1fr_auto]"
                  key={`${item.error_type}-${item.message}`}
                >
                  <div>
                    <AdminStatusBadge value="error">
                      {formatAdminErrorType(item.error_type)}
                    </AdminStatusBadge>
                    <p className="mt-3 text-sm font-bold text-white">
                      {formatAdminErrorMessage(item.error_type, item.message)}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Last seen {formatAdminDateTime(item.last_seen_at)}
                    </p>
                  </div>
                  <div className="self-center rounded-2xl bg-red-400/10 p-4 text-center ring-1 ring-red-300/20">
                    <p className="text-2xl font-black text-red-100">
                      {formatAdminNumber(item.count)}
                    </p>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-200/70">
                      Count
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </AdminPanel>
      </section>

      <AdminPanel className="p-6 relative z-20">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">
          <AdminSelect
            label="Status"
            onChange={(event) => updateRequestFilter("status", event.target.value)}
            value={requestFilters.status}
          >
            <option value="">All statuses</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
            <option value="partial">Partial</option>
          </AdminSelect>
          <AdminSelect
            label="Intent"
            onChange={(event) => updateRequestFilter("intent", event.target.value)}
            value={requestFilters.intent}
          >
            <option value="">All intents</option>
            {ADMIN_INTENT_OPTIONS.map((intent) => (
              <option key={intent} value={intent}>
                {formatAdminCodeLabel(intent)}
              </option>
            ))}
          </AdminSelect>
          <AdminTextInput
            label="Model"
            onChange={(event) => updateRequestFilter("model", event.target.value)}
            placeholder="gpt..."
            value={requestFilters.model}
          />
          <AdminUserSearch
            label="User"
            name="user_id"
            onChange={(event) => updateRequestFilter("user_id", event.target.value)}
            value={requestFilters.user_id}
          />
          <AdminSelect
            label="Limit"
            onChange={(event) => updateRequestFilter("limit", Number(event.target.value))}
            value={requestFilters.limit}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </AdminSelect>
          <button
            className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400"
            onClick={fetchRequests}
            type="button"
          >
            Refresh
          </button>
        </div>
      </AdminPanel>

      <AdminPanel className="overflow-hidden">
        {(requestsState.loading && requestItems.length === 0) ||
        requestsState.error ||
        requestItems.length === 0 ? (
          <div className="p-6">
            <AdminNotice
              error={requestsState.error}
              loading={requestsState.loading}
              message={`No AI requests found for ${dateRange.start_date} to ${dateRange.end_date}.`}
            />
          </div>
        ) : (
          <>
            {requestsState.loading ? (
              <div className="border-b border-white/10 bg-blue-400/10 px-6 py-3 text-xs font-black uppercase tracking-[0.2em] text-blue-100">
                Refreshing request table
              </div>
            ) : null}
            <div
              className={[
                "overflow-x-auto transition-opacity",
                requestsState.loading ? "pointer-events-none opacity-60" : "opacity-100",
              ].join(" ")}
            >
              <table className="w-full min-w-[1180px] text-left">
                <thead className="border-b border-white/10 bg-white/[0.035] text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Message</th>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Intent</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Model</th>
                    <th className="px-6 py-4">Latency</th>
                    <th className="px-6 py-4">Created</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {requestItems.map((request, index) => {
                    const requestId = getRequestId(request);
                    const rowKey =
                      requestId ||
                      `${request.user_id || "unknown-user"}-${request.created_at || "unknown-date"}-${index}`;

                    return (
                      <tr className="transition-colors hover:bg-white/[0.04]" key={rowKey}>
                        <td className="max-w-[340px] px-6 py-4">
                          <p className="line-clamp-2 text-sm font-bold text-white">
                            {request.user_message_preview || request.user_message || "No user message"}
                          </p>
                          <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                            {request.assistant_response_preview || request.assistant_message || "No assistant response"}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-black text-white">{request.user_email || "Unknown"}</p>
                          <p className="mt-1 text-xs text-slate-400">{request.user_id}</p>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-200">
                          {request.intent ? formatAdminCodeLabel(request.intent) : "N/A"}
                        </td>
                        <td className="px-6 py-4">
                          <AdminStatusBadge value={request.status}>
                            {request.status}
                          </AdminStatusBadge>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-300">
                          {request.model || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-sm font-black text-amber-100">
                          {formatAdminLatency(request.latency_ms)}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-300">
                          {formatAdminDateTime(request.created_at)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end">
                            <AdminActionMenu
                              actions={[
                                {
                                  disabled: !requestId,
                                  icon: "visibility",
                                  label: "Inspect",
                                  onClick: () => setSelectedMessageId(requestId),
                                },
                                {
                                  disabled: !requestId || Boolean(mutationAction),
                                  icon: "delete",
                                  label: "Delete",
                                  onClick: () => handleDeleteRequestLog(request),
                                  variant: "danger",
                                },
                              ]}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <AdminPagination
              limit={requestMeta.limit}
              offset={requestMeta.offset}
              onPageChange={(offset) => setRequestFilters((prev) => ({ ...prev, offset }))}
              total={requestMeta.total}
              totalPages={requestMeta.total_pages}
            />
          </>
        )}
      </AdminPanel>

      {selectedMessageId ? (
        <AdminDrawer
          eyebrow="AI Request Detail"
          onClose={closeDetailDrawer}
          title={detail?.intent ? formatAdminCodeLabel(detail.intent) : "Request Analysis"}
          widthClass="max-w-3xl"
        >
          {detailState.loading || detailState.error || !detail ? (
            <div className="mt-6">
              <AdminNotice
                error={detailState.error}
                loading={detailState.loading}
                message="No AI request detail loaded."
              />
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <AdminMetricCard
                  accent={detail.status === "success" || detail.metadata?.status === "success" ? "emerald" : detail.status === "failed" || detail.metadata?.status === "failed" ? "red" : "amber"}
                  icon="rule"
                  label="Status"
                  value={detail.status || detail.metadata?.status || "N/A"}
                />
                <AdminMetricCard
                  accent="blue"
                  icon="psychology"
                  label="Intent"
                  value={
                    detail.intent
                      ? formatAdminCodeLabel(detail.intent)
                      : detail.metadata?.parse_result?.intent
                        ? formatAdminCodeLabel(detail.metadata.parse_result.intent)
                        : "N/A"
                  }
                />
                <AdminMetricCard
                  accent="amber"
                  icon="speed"
                  label="Latency"
                  value={formatAdminLatency(detail.latency_ms || detail.metadata?.latency_ms)}
                />
              </div>

              <AdminPanel className="p-5">
                <p className="text-sm font-black text-white">Conversation</p>
                <div className="mt-4 space-y-4">
                  <div className="rounded-2xl border border-blue-300/15 bg-blue-400/10 p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-blue-200">
                      User Message
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-100">
                      {renderMarkdownText(detail.user_message)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-300/15 bg-emerald-400/10 p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-emerald-200">
                      Assistant Response
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-100">
                      {renderMarkdownText(detail.assistant_message)}
                    </p>
                  </div>
                </div>
              </AdminPanel>

              <AdminPanel className="p-6">
                <p className="mb-4 text-sm font-black text-white">Basic Info</p>
                <div className="space-y-3">
                  {[
                    ["User", detail.user_email || detail.user_id],
                    ["Model", detail.model || detail.metadata?.model],
                    ["Created", formatAdminDateTime(detail.created_at)],
                    ["Duration", detail.latency_ms || detail.metadata?.latency_ms ? `${((detail.latency_ms || detail.metadata.latency_ms) / 1000).toFixed(1)} seconds` : "N/A"],
                  ].map(([label, value]) => (
                    <div className="flex items-center gap-4" key={label}>
                      <span className="w-32 shrink-0 text-xs font-bold uppercase tracking-widest text-slate-500">{label}</span>
                      <span className="text-sm font-medium text-slate-200">{value || "N/A"}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-4">
                    <span className="w-32 shrink-0 text-xs font-bold uppercase tracking-widest text-slate-500">Message ID</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono text-slate-200" title={detail.id}>
                        {detail.id}
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(detail.id);
                          showToast.success("Copied Message ID");
                        }}
                        className="flex items-center justify-center rounded p-1 text-slate-500 transition-colors hover:bg-white/5 hover:text-white"
                        title="Copy Message ID"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[14px]">content_copy</span>
                      </button>
                    </div>
                  </div>
                  {/* Token Usage if available */}
                  {(detail.tokens_used || detail.metadata?.total_tokens) && (
                    <div className="flex items-center gap-4">
                      <span className="w-32 shrink-0 text-xs font-bold uppercase tracking-widest text-slate-500">Token Usage</span>
                      <span className="text-sm font-medium text-slate-200">
                        {formatAdminNumber(detail.tokens_used || detail.metadata?.total_tokens)} tokens
                        {detail.cost ? ` (Est. Cost: $${detail.cost})` : ""}
                      </span>
                    </div>
                  )}
                </div>
              </AdminPanel>

              {/* Error Information */}
              {(detail.error || detail.metadata?.error) && (
                <AdminPanel className="p-6 border border-red-500/30 bg-red-950/20">
                  <p className="text-sm font-black text-red-400">Error Details</p>
                  <div className="mt-4 space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-300/70">
                      Error Step: {detail.metadata?.error_step || "Unknown"}
                    </p>
                    <div className="rounded-xl border border-red-500/20 bg-red-950/40 p-4">
                      <p className="font-mono text-sm leading-6 text-red-200 whitespace-pre-wrap">
                        {detail.error || detail.metadata?.error}
                      </p>
                    </div>
                  </div>
                </AdminPanel>
              )}

              <AdminPanel className="p-6">
                <p className="text-sm font-black text-white">LLM Calls</p>
                <div className="mt-4 space-y-3">
                  {detail.metadata?.llm_calls?.map((call, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/45 p-4"
                    >
                      <div>
                        <p className="font-bold text-slate-200 capitalize">
                          {call.step?.replace(/_/g, " ") || "LLM Call"}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">{call.model}</p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-black ${call.latency_ms > 3000 ? "text-red-400" : "text-emerald-400"}`}
                        >
                          {formatAdminLatency(call.latency_ms)}
                        </p>
                      </div>
                    </div>
                  )) || <p className="text-sm text-slate-500">No LLM calls recorded.</p>}
                </div>
              </AdminPanel>

              {/* Animated Technical Details */}
              <div className="group rounded-2xl border border-white/10 bg-slate-950/45 transition-all">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between p-6 font-black text-slate-300 outline-none transition-colors hover:text-white"
                  onClick={() => setTechDetailsOpen(!isTechDetailsOpen)}
                >
                  Parse Results
                  <span
                    className={`material-symbols-outlined transition-transform duration-300 ${isTechDetailsOpen ? "rotate-180" : ""}`}
                  >
                    expand_more
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${isTechDetailsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 border-t border-white/10 p-6">
                      {detail.metadata?.parse_result ? (
                        <div className="space-y-4">
                          {Object.entries(detail.metadata.parse_result)
                            .filter(([k]) => !["sql", "query_result"].includes(k))
                            .map(([k, v]) => (
                              // <div className="flex items-start gap-4" key={k}>
                              //   <span className="w-32 shrink-0 text-[10px] font-black uppercase tracking-widest text-slate-500">
                              //     {k.replace(/_/g, " ")}
                              //   </span>
                              //   <div className="flex-1 break-words text-sm font-medium text-slate-200">
                              //     {k === "intent" ? (
                              //       formatAdminCodeLabel(v || "unknown")
                              //     ) : (
                              //       renderParsedValue(v, k)
                              //     )}
                              //   </div>
                              // </div>
                              <div
                                className="grid grid-cols-1 items-start gap-x-6 gap-y-1 sm:grid-cols-[160px_minmax(0,1fr)]"
                                key={k}
                              >
                                <span className="text-[10px] font-black uppercase leading-5 tracking-widest text-slate-500">
                                  {k.replace(/_/g, " ")}
                                </span>

                                <div className="min-w-0 break-words text-sm font-medium leading-5 text-slate-200">
                                  {k === "intent" || k === "subject_scope" || k === "reason"
                                    ? formatAdminCodeLabel(v || "unknown")
                                    : renderParsedValue(v, k)}
                                </div>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <p className="text-sm text-slate-500">No parse result available.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </AdminDrawer>
      ) : null}
    </div>
  );
};

export default AdminAiMonitoring;
