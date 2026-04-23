import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

const categoryOptions = [
  "Technology",
  "Income",
  "Lifestyle",
  "Travel",
  "Fixed Costs",
  "Food & Dining",
  "Utilities",
];



const normalizeAmountInput = (rawAmount) => {
  if (!rawAmount) return "";
  return String(rawAmount).replace(/[^0-9.-]/g, "");
};

const normalizeDateInput = (rawDate) => {
  if (!rawDate) return new Date().toISOString().slice(0, 10);

  const parsedDate = new Date(rawDate);
  if (Number.isNaN(parsedDate.getTime())) return new Date().toISOString().slice(0, 10);

  return parsedDate.toISOString().slice(0, 10);
};

const CreateTransaction = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const incomingTransaction = location.state?.transaction;
  const isUpdateMode = location.state?.mode === "update" && Boolean(incomingTransaction);

  const [form, setForm] = useState(() => {
    if (!incomingTransaction) {
      return {
        amount: "",
        category: "Technology",
        date: new Date().toISOString().slice(0, 10),
        description: "",
        title: "",
        type: "expense",
      };
    }

    const amount = normalizeAmountInput(incomingTransaction.amount);
    return {
      amount,
      category: incomingTransaction.category || "Technology",
      date: normalizeDateInput(incomingTransaction.date),
      description: incomingTransaction.description || "",
      title: incomingTransaction.title || "",
      type: incomingTransaction.amount?.startsWith("+") ? "income" : "expense",
    };
  });

  const amountPreview = useMemo(() => {
    const parsed = Number(form.amount || 0);
    if (Number.isNaN(parsed)) return "$0.00";
    const signed = form.type === "income" ? parsed : -Math.abs(parsed);
    return `${signed >= 0 ? "+" : "-"}$${Math.abs(signed).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }, [form.amount, form.type]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/transactions");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 pb-10">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Transactions Workspace
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface md:text-5xl">
            {isUpdateMode ? "Update Transaction" : "Create Transaction"}
          </h1>
          <p className="mt-2 max-w-2xl text-on-surface-variant">
            {isUpdateMode
              ? "Refine this transaction to keep your ledger consistent and accurate."
              : "Record a new transaction to keep your financial timeline complete."}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-8 2xl:grid-cols-12">
        <Card className="w-full min-w-0 rounded-xl border border-surface-container-high/50 bg-surface-container-lowest p-8 2xl:col-span-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Transaction Title
                </label>
                <input
                  className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                  onChange={(event) => handleChange("title", event.target.value)}
                  placeholder="Apple Store Soho"
                  type="text"
                  value={form.title}
                />
              </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                Description
              </label>
              <textarea
                className="min-h-[110px] w-full rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                onChange={(event) => handleChange("description", event.target.value)}
                placeholder="Hardware purchase for mobile development testing"
                value={form.description}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Type
                </label>
                <select
                  className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                  onChange={(event) => handleChange("type", event.target.value)}
                  value={form.type}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Category
                </label>
                <select
                  className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                  onChange={(event) => handleChange("category", event.target.value)}
                  value={form.category}
                >
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Amount
                </label>
                <input
                  className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                  min="0"
                  onChange={(event) => handleChange("amount", event.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  type="number"
                  value={form.amount}
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Date
                </label>
                <input
                  className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary dark:[color-scheme:dark]"
                  onChange={(event) => handleChange("date", event.target.value)}
                  type="date"
                  value={form.date}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="submit">
                <span className="material-symbols-outlined text-sm">save</span>
                {isUpdateMode ? "Update Transaction" : "Create Transaction"}
              </Button>
              <Button onClick={() => navigate("/transactions")} type="button" variant="ghost">
                Cancel
              </Button>
            </div>
          </form>
        </Card>

        <Card className="w-full min-w-0 rounded-xl border border-surface-container-high/50 bg-surface-container-low p-8 2xl:col-span-4">
          <h2 className="mb-5 text-lg font-bold text-on-surface">Live Preview</h2>
          <div className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-5">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="font-bold text-on-surface">{form.title || "Untitled Transaction"}</p>
              <span
                className={[
                  "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                  form.type === "income"
                    ? "bg-primary/10 text-primary"
                    : "bg-surface-container text-on-secondary-container",
                ].join(" ")}
              >
                {form.category}
              </span>
            </div>
            <p className="mb-4 text-sm text-on-surface-variant">
              {form.description || "No description provided yet."}
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">{form.date || "No date"}</span>
              <span
                className={[
                  "font-bold",
                  form.type === "income" ? "text-primary" : "text-on-surface",
                ].join(" ")}
              >
                {amountPreview}
              </span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-6 border border-primary/10">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-xl">lightbulb</span>
              </div>
              <div>
                <h4 className="mb-1 font-bold text-on-surface text-sm">AI Insight</h4>
                <p className="text-xs leading-relaxed text-on-surface-variant">
                  We use the <strong>Transaction Title</strong> and <strong>Category</strong> to accurately match recurring patterns in your ledger. Maintaining a consistent nomenclature will significantly enhance AI-driven predictions.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CreateTransaction;
