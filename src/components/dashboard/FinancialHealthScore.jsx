// File: src/components/dashboard/FinancialHealthScore.jsx
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";



// ── Level → colour mapping ──────────────────────────────────────────────────
const LEVEL_CONFIG = {
  excellent: {
    color: "#10b981",
    colorEnd: "#34d399",
    bg: "rgba(16,185,129,0.10)",
    text: "text-emerald-400",
  },
  good: {
    color: "#3b82f6",
    colorEnd: "#60a5fa",
    bg: "rgba(59,130,246,0.10)",
    text: "text-blue-400",
  },
  fair: {
    color: "#f59e0b",
    colorEnd: "#fbbf24",
    bg: "rgba(245,158,11,0.10)",
    text: "text-amber-400",
  },
  poor: {
    color: "#ef4444",
    colorEnd: "#f87171",
    bg: "rgba(239,68,68,0.10)",
    text: "text-rose-400",
  },
  no_data: {
    color: "#6b7280",
    colorEnd: "#9ca3af",
    bg: "rgba(107,114,128,0.10)",
    text: "text-gray-400",
  },
};

const STATUS_DOT = {
  good: "bg-emerald-400",
  warning: "bg-amber-400",
  poor: "bg-rose-400",
  no_data: "bg-gray-400",
};

// ── SVG Circular Gauge ──────────────────────────────────────────────────────
const GAUGE_SIZE = 140;
const STROKE_WIDTH = 10;
const RADIUS = (GAUGE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const CircularGauge = ({ score, level }) => {
  const cfg = LEVEL_CONFIG[level] || LEVEL_CONFIG.no_data;
  const pct = Math.max(0, Math.min(score ?? 0, 100));
  const offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
  const gradientId = `gauge-grad-${level}`;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width={GAUGE_SIZE}
        height={GAUGE_SIZE}
        className="gauge-svg -rotate-90"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={cfg.color} />
            <stop offset="100%" stopColor={cfg.colorEnd} />
          </linearGradient>
        </defs>

        {/* Track */}
        <circle
          cx={GAUGE_SIZE / 2}
          cy={GAUGE_SIZE / 2}
          r={RADIUS}
          fill="none"
          className="stroke-surface-container-high/40"
          strokeWidth={STROKE_WIDTH}
        />

        {/* Fill */}
        <circle
          cx={GAUGE_SIZE / 2}
          cy={GAUGE_SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          className="gauge-fill-anim"
          style={{ "--gauge-offset": offset }}
        />
      </svg>

      {/* Centre label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {level === "no_data" ? (
          <span className="material-symbols-outlined text-2xl text-on-surface-variant/40">
            help_outline
          </span>
        ) : (
          <span
            className="text-[2.2rem] font-extrabold leading-none tracking-tight"
            style={{ color: cfg.color }}
          >
            {pct}
          </span>
        )}
        <span className="mt-0.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-on-surface-variant">
          {level === "no_data" ? "No data" : "/ 100"}
        </span>
      </div>
    </div>
  );
};

// ── Mini progress bar ───────────────────────────────────────────────────────
const MiniBar = ({ value, color }) => {
  const w = Math.max(0, Math.min(value ?? 0, 100));
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-high/40">
      <div
        className="h-1 rounded-full transition-all duration-700 ease-out"
        style={{ width: `${w}%`, backgroundColor: color }}
      />
    </div>
  );
};

// ── Component card ──────────────────────────────────────────────────────────
const ComponentCard = ({
  icon,
  title,
  available,
  score,
  status,
  color,
  children,
  emptyText,
  ctaText,
  onCta,
}) => {
  const dotClass = STATUS_DOT[status] || STATUS_DOT.no_data;

  return (
    <div className="rounded-xl border border-surface-container-high/40 bg-surface-container-lowest p-3 transition-colors hover:border-surface-container-high/70">
      {/* Header */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-6 w-6 items-center justify-center rounded-lg text-white"
            style={{ backgroundColor: color }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 13 }}>
              {icon}
            </span>
          </span>
          <span className="text-[0.78rem] font-semibold text-on-surface">{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
          <span className="text-[0.65rem] font-medium capitalize text-on-surface-variant">
            {status === "no_data" ? "—" : status}
          </span>
        </div>
      </div>

      {available ? (
        <>
          <MiniBar value={score} color={color} />
          <div className="mt-2.5 space-y-1.5">{children}</div>
        </>
      ) : (
        <div className="flex flex-col items-center py-3 text-center">
          <span className="material-symbols-outlined mb-1 text-xl text-on-surface-variant/30">
            info
          </span>
          <p className="text-[0.72rem] text-on-surface-variant">{emptyText}</p>
          {ctaText && onCta && (
            <button
              onClick={onCta}
              className="mt-2 rounded-lg bg-primary/10 px-3 py-1 text-[0.7rem] font-semibold text-primary transition-colors hover:bg-primary/20"
            >
              {ctaText}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// ── Metric row helper ───────────────────────────────────────────────────────
const MetricRow = ({ label, value, sub }) => (
  <div className="flex items-baseline justify-between gap-2 py-1">
    <span className="text-[0.8rem] text-on-surface-variant font-medium">{label}</span>
    <div className="text-right">
      <span className="text-[0.95rem] font-bold text-on-surface">{value}</span>
      {sub && <p className="text-[0.7rem] text-on-surface-variant mt-0.5">{sub}</p>}
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════
//  Main component
// ═══════════════════════════════════════════════════════════════════════════
const FinancialHealthScore = ({ data, loading }) => {
  const navigate = useNavigate();
  const cfg = useMemo(
    () => LEVEL_CONFIG[data?.level] || LEVEL_CONFIG.no_data,
    [data?.level],
  );

  // ── Loading skeleton ──────────────────────────────────────────────────
  if (loading || !data) {
    return (
      <div className="flex h-full flex-col">
        <div className="mb-4 flex items-center gap-2">
          <div className="h-5 w-5 animate-pulse rounded bg-surface-container-low/40" />
          <div className="h-5 w-32 animate-pulse rounded bg-surface-container-low/40" />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <div className="h-[140px] w-[140px] animate-pulse rounded-full bg-surface-container-low/30" />
          <div className="w-full space-y-3">
            <div className="h-20 w-full animate-pulse rounded-xl bg-surface-container-low/20" />
            <div className="h-20 w-full animate-pulse rounded-xl bg-surface-container-low/20" />
          </div>
        </div>
      </div>
    );
  }

  const { score, level, label, components } = data;
  const { savings, budget } = components;

  return (
    <div className="flex h-full flex-col">
      {/* Title */}
      <h2 className="text-[clamp(1.08rem,1.5vw,1.38rem)] font-semibold text-on-surface flex items-center gap-2">
        <span className="material-symbols-outlined text-base" style={{ color: cfg.color }}>
          favorite
        </span>
        Financial Health
      </h2>

      {/* Gauge */}
      <div className="mt-3 flex flex-col items-center">
        <CircularGauge score={score} level={level} />
        <p
          className="mt-2 rounded-full px-3 py-0.5 text-[0.72rem] font-bold"
          style={{ color: cfg.color, backgroundColor: cfg.bg }}
        >
          {label}
        </p>
      </div>

      {/* Component breakdown */}
      <div className="mt-6 flex flex-1 flex-col gap-4">
        {/* ── Savings card ── */}
        <ComponentCard
          icon="savings"
          title="Savings"
          available={savings.available}
          score={savings.score}
          status={savings.status}
          color="#10b981"
          emptyText="No transaction data this month"
          ctaText="Add Transaction"
          onCta={() => navigate("/transactions")}
        >
          <div className="pt-2">
            <MetricRow
              label="Savings Rate"
              value={
                savings.savings_rate !== null
                  ? `${savings.savings_rate.toFixed(1)}%`
                  : "N/A"
              }
              sub={
                savings.savings_rate === null && savings.available
                  ? "No income recorded"
                  : undefined
              }
            />
          </div>
        </ComponentCard>

        {/* ── Budget card ── */}
        <ComponentCard
          icon="account_balance"
          title="Budget"
          available={budget.available}
          score={budget.score}
          status={budget.status}
          color="#3b82f6"
          emptyText="No budgets set for this month"
          ctaText="Create Budget"
          onCta={() => navigate("/budget")}
        >
          <div className="pt-2 space-y-1">
            <MetricRow
              label="Budget Usage"
              value={
                budget.usage_percent !== null
                  ? `${budget.usage_percent.toFixed(1)}%`
                  : "N/A"
              }
            />
            <MetricRow
              label="Over Budget"
              value={`${budget.over_budget_categories_count} / ${budget.total_budget_categories}`}
              sub="categories exceeded"
            />
          </div>
        </ComponentCard>
      </div>
    </div>
  );
};

export default FinancialHealthScore;
