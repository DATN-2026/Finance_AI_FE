// File: src/pages/user/CreateBudget.jsx
import { useState, useMemo, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import categoryService from "../../services/categoryService";
import budgetService from "../../services/budgetService";
import { showToast } from "../../utils/toast";
import { parseError } from "../../utils/error";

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
  const { id } = useParams();
  const isUpdate = !!id;

  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState(months[new Date().getMonth()]);
  const [year, setYear] = useState(currentYear);
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isUpdate);

  useEffect(() => {
    const initData = async () => {
      try {
        const catData = await categoryService.getAllCategories("expense");
        setCategories(catData.items);

        if (isUpdate) {
          const budget = await budgetService.getBudgetById(id);
          // Convert to clean integer string to remove trailing .00
          setAmount(Math.floor(Number(budget.amount)).toString());
          setMonth(months[budget.month - 1]);
          setYear(budget.year);
          setSelectedCategoryId(budget.category?.id);
        } else if (catData.items.length > 0) {
          setSelectedCategoryId(catData.items[0].id);
        }
      } catch (error) {
        console.error("initData error:", error);
        showToast.error("Failed to load initial data");
      } finally {
        setFetching(false);
      }
    };
    initData();
  }, [id, isUpdate]);

  const { initialCategories, extraCategories } = useMemo(() => {
    if (!categories.length) return { initialCategories: [], extraCategories: [] };

    let sorted = categories;
    // If updating and selected category isn't in first 6, ensure it's visible
    if (
      isUpdate &&
      selectedCategoryId &&
      !categories.slice(0, 6).find((c) => c.id === selectedCategoryId)
    ) {
      const selected = categories.find((c) => c.id === selectedCategoryId);
      if (selected) {
        sorted = [selected, ...categories.filter((c) => c.id !== selectedCategoryId)];
      }
    }

    return {
      initialCategories: sorted.slice(0, 6),
      extraCategories: sorted.slice(6),
    };
  }, [categories, isUpdate, selectedCategoryId]);

  const selectedCategory = useMemo(() => {
    return categories.find((c) => c.id === selectedCategoryId);
  }, [selectedCategoryId, categories]);

  const handleInitialize = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      showToast.error("Please enter a valid amount");
      return;
    }
    if (!selectedCategoryId) {
      showToast.error("Please select a category");
      return;
    }

    setLoading(true);
    try {
      const monthIndex = months.indexOf(month) + 1;

      if (isUpdate) {
        // Only amount, month, and year for updates
        await budgetService.updateBudget(id, {
          amount: parseFloat(amount),
          month: monthIndex,
          year: year,
        });
        showToast.success("Budget updated successfully");
      } else {
        await budgetService.createBudget({
          category_id: selectedCategoryId,
          amount: parseFloat(amount),
          month: monthIndex,
          year: year,
        });
        showToast.success("Budget created successfully");
      }
      navigate("/budget");
    } catch (error) {
      console.error("budget action error:", error);
      showToast.error(parseError(error, "Action failed"));
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex h-[60vh] w-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // Helper function to render category button
  const renderCategory = (cat) => {
    const isSelected = selectedCategoryId === cat.id;
    const isDisabled = isUpdate && !isSelected;

    return (
      <button
        key={cat.id}
        onClick={() => !isDisabled && setSelectedCategoryId(cat.id)}
        className={`group relative flex items-center gap-4 rounded-xl border-2 p-4 transition-all duration-300 ${
          isSelected
            ? "border-primary bg-primary/[0.04] shadow-md shadow-primary/5"
            : "border-transparent bg-surface-container-low hover:border-outline-variant/40 hover:bg-surface-container-high"
        } ${isDisabled ? "opacity-30 cursor-not-allowed grayscale" : ""}`}
      >
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
        >
          <span className={`material-symbols-outlined text-2xl ${isSelected ? "font-fill" : ""}`}>
            {cat.icon}
          </span>
        </div>
        <div className="text-left">
          <p className={`text-sm font-bold ${isSelected ? "text-primary" : "text-on-surface"}`}>
            {cat.name}
          </p>
          <p
            className={`text-[10px] font-medium ${isSelected ? "text-primary opacity-80" : "text-on-surface-variant"}`}
          >
            {isSelected ? "Selected" : "Select Category"}
          </p>
        </div>
        {isSelected && (
          <div className="absolute right-2 top-2 font-fill text-primary">
            <span className="material-symbols-outlined text-[16px]">check_circle</span>
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="mx-auto w-full space-y-8 pb-32 pt-6">
      {/* Upper Navigation / Actions */}
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            {isUpdate ? "Update" : "Create"} <span className="text-primary">Budget</span>
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            {isUpdate ? "Modify" : "Define"} your financial boundaries for {month} {year}.
          </p>
        </div>
        <Button onClick={() => navigate("/budget")} variant="ghost" className="px-6">
          <span className="material-symbols-outlined text-lg">close</span>
          Cancel
        </Button>
      </section>

      {/* Main Content Card */}
      <Card className="overflow-visible border-0 bg-surface-container-lowest p-1 shadow-2xl">
        <div className="space-y-0.5">
          {/* Section: Amount Allocation */}
          <div className="rounded-t-[1.4rem] bg-gradient-to-b from-primary/[0.05] to-transparent p-10 pb-12">
            <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
              <div className="w-full max-w-md space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
                  Budget Limit
                </label>
                <div className="relative flex w-fit max-w-full items-baseline gap-4 overflow-hidden">
                  <input
                    type="number"
                    value={amount}
                    min="0"
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === "" || parseFloat(val) >= 0) {
                        setAmount(val);
                      }
                    }}
                    placeholder="0"
                    className="w-full min-w-[120px] border-none bg-transparent p-0 text-[clamp(2.5rem,8vw,4rem)] font-black text-on-surface placeholder:text-on-surface-variant focus:ring-0"
                  />
                  <span className="shrink-0 text-[clamp(1.5rem,4vw,2.5rem)] font-black text-on-surface-variant">
                    VNĐ
                  </span>
                </div>
              </div>

              <div className="flex w-full shrink-0 items-center gap-3 sm:w-auto">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface">Month</label>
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
                  <label className="text-[10px] font-bold uppercase text-on-surface">Year</label>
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

          <div className="h-px bg-outline-variant opacity-20 mx-10" />

          {/* Section: Category Selection */}
          <div className="p-10 space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-on-surface">
                  {isUpdate ? "Assigned Category" : "Available Categories"}
                </h3>
                <p className="text-xs font-medium text-on-surface-variant opacity-60">
                  {isUpdate
                    ? "Category cannot be changed after creation."
                    : "Select the area of finance this budget controls."}
                </p>
              </div>
              {!isUpdate && extraCategories.length > 0 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className={`relative overflow-hidden rounded-full border border-outline-variant/40 text-xs font-bold text-on-surface-variant transition-all duration-500 hover:bg-surface-container-high h-9 ${
                    isExpanded ? "w-[95px]" : "w-[155px]"
                  }`}
                >
                  <div
                    className={`absolute inset-0 flex w-full items-center justify-center gap-1.5 transition-all duration-500 ease-in-out ${
                      isExpanded ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"
                    }`}
                  >
                    <span className="whitespace-nowrap">More Categories</span>
                    <span className="material-symbols-outlined text-[18px]">expand_all</span>
                  </div>
                  <div
                    className={`absolute inset-0 flex w-full items-center justify-center gap-1.5 transition-all duration-500 ease-in-out ${
                      isExpanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
                    }`}
                  >
                    <span className="whitespace-nowrap">Fewer</span>
                    <span className="material-symbols-outlined text-[18px]">collapse_all</span>
                  </div>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {initialCategories.map(renderCategory)}
            </div>

            {/* Animated Extra Categories */}
            <div
              className="grid transition-[grid-template-rows] duration-500 ease-in-out"
              style={{ gridTemplateRows: isExpanded ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 pt-4">
                  {extraCategories.map(renderCategory)}
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-outline-variant opacity-20 mx-10" />

          {/* Footer Area inside the Card */}
          <div className="p-10 bg-surface-container-low rounded-b-[1.4rem] border-t border-outline-variant/10">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-sm font-bold text-on-surface">Ready to specialize?</p>
                <p className="text-xs font-medium text-on-surface-variant">
                  {isUpdate ? "Updating" : "Limiting"}{" "}
                  <span className="font-bold text-primary">{selectedCategory?.name}</span> for{" "}
                  <span className="underline decoration-primary decoration-2 underline-offset-4">
                    {month} {year}
                  </span>
                  .
                </p>
              </div>
              <Button
                onClick={handleInitialize}
                disabled={loading}
                className="w-full sm:w-auto px-12 py-4 shadow-xl text-base"
              >
                {loading
                  ? isUpdate
                    ? "Updating..."
                    : "Creating..."
                  : isUpdate
                    ? "Save Changes"
                    : "Initialize Budget"}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CreateBudget;
