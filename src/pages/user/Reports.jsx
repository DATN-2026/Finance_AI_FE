// File: src/pages/user/user/Reports.jsx
import Card from "../../components/common/Card";

const impactRows = [
  {
    account: "Chase Private Client",
    amount: "-$4,250.00",
    amountClass: "text-on-surface",
    category: "Housing",
    date: "May 12, 2024",
    icon: "home_work",
    title: "Mortgage Principal Payment",
  },
  {
    account: "Brokerage *829",
    amount: "+$1,840.12",
    amountClass: "text-primary",
    category: "Investments",
    date: "May 10, 2024",
    icon: "show_chart",
    title: "Vanguard Dividend Yield",
  },
  {
    account: "Amex Platinum",
    amount: "-$2,120.00",
    amountClass: "text-on-surface",
    category: "Travel",
    date: "May 08, 2024",
    icon: "flight_takeoff",
    title: "Emirates Airlines - DXB",
  },
];

const Reports = () => (
  <div className="space-y-10 pb-10">
    <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-[3rem] font-extrabold tracking-tight text-on-surface md:text-[3.5rem]">
          Financial Insight
        </h1>
        <p className="mt-2 max-w-xl text-lg text-slate-500">
          A curated overview of your liquidity, growth velocity, and asset distribution.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          className="flex items-center gap-2 rounded-full border border-primary/10 bg-surface-container-lowest px-6 py-3 font-bold text-primary transition-all hover:bg-primary hover:text-white"
          type="button"
        >
          <span className="material-symbols-outlined text-lg">download</span>
          Export Report
        </button>
        <button
          className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-on-primary transition-all hover:shadow-lg hover:shadow-primary/20"
          type="button"
        >
          <span className="material-symbols-outlined text-lg">calendar_today</span>
          Last 30 Days
        </button>
      </div>
    </section>

    <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <Card className="group flex flex-col justify-between rounded-xl border-0 bg-surface-container-lowest p-8 transition-all hover:bg-primary">
        <div className="mb-8 flex items-start justify-between">
          <div className="rounded-2xl bg-primary/10 p-3 group-hover:bg-white/20">
            <span className="material-symbols-outlined material-symbols-filled text-primary group-hover:text-white">
              account_balance
            </span>
          </div>
          <span className="rounded-full bg-primary/5 px-3 py-1 text-xs font-bold text-primary group-hover:bg-white/10 group-hover:text-white">
            +12.4%
          </span>
        </div>
        <div>
          <p className="mb-1 text-sm font-bold uppercase tracking-widest text-slate-400 group-hover:text-white/70">
            Total Assets
          </p>
          <h3 className="text-4xl font-extrabold text-on-surface group-hover:text-white">
            $1,482,900
          </h3>
        </div>
      </Card>

      <Card className="flex flex-col justify-between rounded-xl border-0 bg-surface-container-lowest p-8">
        <div className="mb-8 flex items-start justify-between">
          <div className="rounded-2xl bg-error/10 p-3">
            <span className="material-symbols-outlined material-symbols-filled text-error">
              credit_card_off
            </span>
          </div>
          <span className="rounded-full bg-error/5 px-3 py-1 text-xs font-bold text-error">
            -2.1%
          </span>
        </div>
        <div>
          <p className="mb-1 text-sm font-bold uppercase tracking-widest text-slate-400">
            Liabilities
          </p>
          <h3 className="text-4xl font-extrabold text-on-surface">$245,100</h3>
        </div>
      </Card>

      <Card className="relative overflow-hidden rounded-xl border-0 bg-primary p-8 text-on-primary">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="relative z-10 mb-8 flex items-start justify-between">
          <div className="rounded-2xl bg-white/20 p-3">
            <span className="material-symbols-outlined material-symbols-filled text-white">
              trending_up
            </span>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">
            Growth Peak
          </span>
        </div>
        <div className="relative z-10">
          <p className="mb-1 text-sm font-bold uppercase tracking-widest text-white/70">
            Net Worth
          </p>
          <h3 className="text-4xl font-extrabold">$1,237,800</h3>
        </div>
      </Card>
    </section>

    <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <Card className="relative overflow-hidden rounded-lg border-0 bg-surface-container-low p-8 lg:col-span-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h4 className="text-xl font-extrabold">Spending Velocity</h4>
            <p className="text-sm text-slate-500">Daily outflow patterns over 30 days</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-xs font-bold uppercase text-slate-400">Current Month</span>
          </div>
        </div>

        <div className="relative h-64 w-full">
          <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 800 200">
            <defs>
              <linearGradient id="reportGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#0058be" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0058be" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,150 C100,140 150,180 200,130 C250,80 300,120 350,110 C400,100 450,40 500,60 C550,80 600,140 650,130 C700,120 750,160 800,140 L800,200 L0,200 Z"
              fill="url(#reportGradient)"
            />
            <path
              d="M0,150 C100,140 150,180 200,130 C250,80 300,120 350,110 C400,100 450,40 500,60 C550,80 600,140 650,130 C700,120 750,160 800,140"
              fill="none"
              stroke="#0058be"
              strokeLinecap="round"
              strokeWidth="3"
            />
            <line
              stroke="#000"
              strokeDasharray="4"
              strokeOpacity="0.05"
              x1="200"
              x2="200"
              y1="0"
              y2="200"
            />
            <circle cx="200" cy="130" fill="#0058be" r="6" stroke="#fff" strokeWidth="3" />
          </svg>
          <div className="glass-panel absolute left-[180px] top-10 rounded-xl border border-white/40 p-3 shadow-xl">
            <p className="text-[10px] font-bold uppercase text-slate-400">May 14</p>
            <p className="text-sm font-extrabold">$1,240.00</p>
          </div>
        </div>
      </Card>

      <Card className="flex flex-col items-center rounded-lg border-0 bg-surface-container-lowest p-8 lg:col-span-4">
        <div className="mb-6 text-center">
          <h4 className="text-xl font-extrabold">Asset Allocation</h4>
          <p className="text-sm text-slate-500">Distribution by portfolio type</p>
        </div>
        <div className="relative mb-6 flex h-48 w-48 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" fill="none" r="40" stroke="#f2f3fd" strokeWidth="12" />
            <circle
              cx="50"
              cy="50"
              fill="none"
              r="40"
              stroke="#0058be"
              strokeDasharray="163 251"
              strokeWidth="12"
            />
            <circle
              cx="50"
              cy="50"
              fill="none"
              r="40"
              stroke="#495e8a"
              strokeDasharray="60 251"
              strokeDashoffset="-163"
              strokeWidth="12"
            />
            <circle
              cx="50"
              cy="50"
              fill="none"
              r="40"
              stroke="#b6ccff"
              strokeDasharray="28 251"
              strokeDashoffset="-223"
              strokeWidth="12"
            />
          </svg>
          <div className="absolute text-center">
            <p className="text-[10px] font-bold uppercase text-slate-400">Total</p>
            <p className="text-xl font-extrabold">$1.4M</p>
          </div>
        </div>
        <div className="w-full space-y-3">
          {[
            { color: "bg-primary", label: "Equities", value: "65%" },
            { color: "bg-secondary", label: "Real Estate", value: "24%" },
            { color: "bg-secondary-container", label: "Cash/Stable", value: "11%" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`h-3 w-3 rounded-full ${item.color}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              <span className="text-sm font-bold">{item.value}</span>
            </div>
          ))}
        </div>
      </Card>
    </section>

    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold">High-Impact Transactions</h2>
        <button className="text-sm font-bold text-primary hover:underline" type="button">
          View Ledger Archive
        </button>
      </div>
      <Card className="overflow-hidden rounded-xl border-0 bg-surface-container-lowest">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Description
              </th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Category
              </th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Account
              </th>
              <th className="px-8 py-5 text-right text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Impact
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-low">
            {impactRows.map((row) => (
              <tr key={row.title} className="transition-colors hover:bg-blue-50/50">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container">
                      <span className="material-symbols-outlined text-slate-600">{row.icon}</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{row.title}</p>
                      <p className="text-xs text-slate-500">{row.date}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5 text-sm font-medium">{row.category}</td>
                <td className="px-8 py-5 text-sm font-medium italic text-slate-500">
                  {row.account}
                </td>
                <td className={`px-8 py-5 text-right font-extrabold ${row.amountClass}`}>
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </section>
  </div>
);

export default Reports;
