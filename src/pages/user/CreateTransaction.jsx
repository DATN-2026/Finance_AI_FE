import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import transactionService from "../../services/transactionService";
import categoryService from "../../services/categoryService";
import { showToast } from "../../utils/toast";
import { formatVND } from "../../utils/format";
import { parseError } from "../../utils/error";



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
  const { id } = useParams();

  const incomingTransaction = location.state?.transaction;
  const isUpdateMode = (location.state?.mode === "update" || !!id) && (id !== "create");

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  const [form, setForm] = useState({
    amount: "",
    category: "",
    date: new Date().toISOString().slice(0, 10),
    description: "",
    type: "expense",
  });

  // Initialize form if incomingTransaction exists
  useEffect(() => {
    if (incomingTransaction) {
      const amount = Math.abs(parseFloat(normalizeAmountInput(incomingTransaction.amount)) || 0).toString();
      setForm({
        amount,
        category: incomingTransaction.category?.id || "",
        date: normalizeDateInput(incomingTransaction.rawDate || incomingTransaction.date),
        description: incomingTransaction.description || "",
        type: incomingTransaction.type || "expense",
      });
    }
  }, [incomingTransaction]);

  // Fetch transaction by ID if not provided by state
  useEffect(() => {
    const fetchTransaction = async () => {
      if (id && !incomingTransaction) {
        setIsFetching(true);
        try {
          const data = await transactionService.getTransactionById(id);
          const amount = Math.abs(parseFloat(data.amount) || 0).toString();
          setForm({
            amount,
            category: data.category_id || data.category?.id || "",
            date: normalizeDateInput(data.transaction_date),
            description: data.description || "",
            type: data.type || "expense",
          });
        } catch (error) {
          console.error("fetchTransaction error:", error);
          showToast.error("Failed to load transaction details");
          navigate("/transactions");
        } finally {
          setIsFetching(false);
        }
      }
    };
    fetchTransaction();
  }, [id, incomingTransaction, navigate]);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAllCategories();
        setCategories(data.items);
        
        // Set default category if creating new and categories exist
        if (!isUpdateMode && data.items.length > 0) {
          setForm((prev) => {
            if (!prev.category) return { ...prev, category: data.items[0].id };
            return prev;
          });
        }
      } catch (error) {
        console.error("fetchCategories error:", error);
        showToast.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, [isUpdateMode]);

  const selectedCategory = useMemo(() => {
    return categories.find(cat => cat.id === form.category) || categories[0];
  }, [categories, form.category]);

  const amountPreview = useMemo(() => {
    return formatVND(form.amount || 0, form.type);
  }, [form.amount, form.type]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!form.amount || !form.category || !form.date) {
      showToast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        amount: parseFloat(form.amount),
        category_id: form.category,
        description: form.description,
        transaction_date: form.date,
        type: form.type,
      };

      if (isUpdateMode) {
        await transactionService.updateTransaction(id || incomingTransaction.id, payload);
        showToast.success("Transaction updated successfully");
      } else {
        await transactionService.createTransaction(payload);
        showToast.success("Transaction created successfully");
      }
      navigate("/transactions");
    } catch (error) {
      showToast.error(parseError(error, "Something went wrong"));
    } finally {
      setLoading(false);
    }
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
            {isFetching ? "Loading transaction details..." : (isUpdateMode
              ? "Refine this transaction to keep your ledger consistent and accurate."
              : "Record a new transaction to keep your financial timeline complete.")}
          </p>
        </div>
      </section>

      {isFetching ? (
        <div className="flex flex-col items-center justify-center py-20 bg-surface-container-low rounded-3xl border border-outline-variant/20">
            <span className="material-symbols-outlined text-5xl text-primary animate-spin mb-4">sync</span>
            <p className="text-on-surface-variant font-medium">Fetching secure transaction data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-8 2xl:grid-cols-12">
        <Card className="w-full min-w-0 rounded-xl border border-surface-container-high/50 bg-surface-container-lowest p-8 2xl:col-span-8">
          <form className="space-y-6" onSubmit={handleSubmit}>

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
                  required
                  value={form.category}
                >
                  <option value="" disabled>Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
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
              <Button disabled={loading} type="submit">
                <span className="material-symbols-outlined text-sm">
                  {loading ? "sync" : "save"}
                </span>
                {loading 
                  ? (isUpdateMode ? "Updating..." : "Creating...") 
                  : (isUpdateMode ? "Update Transaction" : "Create Transaction")}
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
              <p className="font-bold text-on-surface">{selectedCategory?.name || "New Transaction"}</p>
              <span
                className={[
                  "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                  form.type === "income"
                    ? "bg-primary/10 text-primary"
                    : "bg-surface-container text-on-secondary-container",
                ].join(" ")}
              >
                {selectedCategory?.name || "Uncategorized"}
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
                  We use your <strong>Description</strong> and <strong>Category</strong> to accurately match recurring patterns in your ledger. Providing clear descriptions will significantly enhance AI-driven predictions.
                </p>
              </div>
            </div>
          </div>
        </Card>
        </div>
      )}
    </div>
  );
};

export default CreateTransaction;
