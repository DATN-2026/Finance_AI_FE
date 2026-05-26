// File: src/pages/user/Transactions.jsx
import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import transactionService from "../../services/transactionService";
import categoryService from "../../services/categoryService";
import { showToast } from "../../utils/toast";
import { showDeleteConfirm } from "../../utils/confirm";
import { parseError } from "../../utils/error";

const Transactions = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // State for data
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // State for filters - Initialize from location state if coming from Dashboard
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryIdFilter, setCategoryIdFilter] = useState("");
  const [startDate, setStartDate] = useState(location.state?.startDate || "");
  const [endDate, setEndDate] = useState(location.state?.endDate || "");

  // State for pagination
  const [pagination, setPagination] = useState({
    limit: 10,
    offset: 0,
    total: 0,
    totalPages: 0,
    currentPage: 1,
  });

  /**
   * Fetch categories for the select box
   */
  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAllCategories();
      setCategories(data.items);
    } catch (error) {
      console.error("fetchCategories error:", error);
      showToast.error("Failed to load categories");
    }
  };

  /**
   * Fetch transactions based on filters and pagination
   */
  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        type: typeFilter,
        category_id: categoryIdFilter,
        start_date: startDate,
        end_date: endDate,
        limit: pagination.limit,
        offset: (pagination.currentPage - 1) * pagination.limit,
      };

      const data = await transactionService.getTransactions(params);
      setTransactions(data.items);
      setPagination((prev) => ({
        ...prev,
        total: data.meta.total,
        totalPages: data.meta.total_pages,
      }));
    } catch (error) {
      console.error("fetchTransactions error:", error);
      showToast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  }, [typeFilter, categoryIdFilter, startDate, endDate, pagination.currentPage, pagination.limit]);

  // Initial fetch
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch transactions when filters or page changes
  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Listen for global transaction updates (e.g., from AI Assistant)
  useEffect(() => {
    const handleTransactionsUpdated = () => {
      fetchTransactions();
    };

    window.addEventListener("transactions-updated", handleTransactionsUpdated);
    return () => {
      window.removeEventListener("transactions-updated", handleTransactionsUpdated);
    };
  }, [fetchTransactions]);

  const handleReset = () => {
    setTypeFilter("");
    setCategoryIdFilter("");
    setStartDate("");
    setEndDate("");
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
    }
  };

  const handleDelete = (transaction) => {
    showDeleteConfirm({
      itemName: transaction.description,
      onConfirm: async () => {
        try {
          await transactionService.deleteTransaction(transaction.id);
          showToast.success("Transaction deleted successfully");
          fetchTransactions(); // Refresh the list
        } catch (error) {
          showToast.error(parseError(error, "Failed to delete transaction"));
        }
      },
    });
  };

  /**
   * Logic: 1 ... (current-2) (current-1) current (current+1) (current+2) ... total
   */
  const generatePaginationNumbers = () => {
    const { currentPage, totalPages } = pagination;
    const delta = 2; // Số lượng trang hiển thị quanh trang hiện tại
    const range = [];
    const rangeWithDots = [];

    // Luôn thêm trang đầu và trang cuối, cùng với khoảng delta quanh currentPage
    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    // Thêm trang 1
    rangeWithDots.push(1);

    if (currentPage - delta > 2) {
      rangeWithDots.push("...");
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...");
    }

    // Thêm trang cuối (nếu có nhiều hơn 1 trang)
    if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  return (
    <div className="space-y-8 pb-20">
      <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            Ledger <span className="text-primary">&amp;</span> Flows
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            A curated view of your financial movements, analyzed by AI for precision and patterns.
          </p>
        </div>
        <Button
          className="h-11 px-5 shadow-lg text-sm"
          onClick={() => navigate("/transactions/create")}
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Transaction
        </Button>
      </section>

      {/* Filter Section */}
      <section className="grid grid-cols-1 gap-4 rounded-lg bg-surface-container-low p-4 md:grid-cols-12">
        <div className="md:col-span-2">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            Type
          </label>
          <div className="relative">
            <select
              className="w-full appearance-none rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 pr-10 text-sm text-on-surface focus:border-primary focus:outline-none"
              onChange={(event) => {
                setTypeFilter(event.target.value);
                setPagination((prev) => ({ ...prev, currentPage: 1 }));
              }}
              value={typeFilter}
            >
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              expand_more
            </span>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            Category
          </label>
          <div className="relative">
            <select
              className="w-full appearance-none rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 pr-10 text-sm text-on-surface focus:border-primary focus:outline-none"
              onChange={(event) => {
                setCategoryIdFilter(event.target.value);
                setPagination((prev) => ({ ...prev, currentPage: 1 }));
              }}
              value={categoryIdFilter}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              expand_more
            </span>
          </div>
        </div>

        <div className="md:col-span-3">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            Start date
          </label>
          <div className="relative">
            <input
              className="w-full appearance-none rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none dark:[color-scheme:dark]"
              onChange={(event) => {
                setStartDate(event.target.value);
                setPagination((prev) => ({ ...prev, currentPage: 1 }));
              }}
              type="date"
              value={startDate}
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            End date
          </label>
          <div className="relative">
            <input
              className="w-full appearance-none rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none dark:[color-scheme:dark]"
              onChange={(event) => {
                setEndDate(event.target.value);
                setPagination((prev) => ({ ...prev, currentPage: 1 }));
              }}
              type="date"
              value={endDate}
            />
          </div>
        </div>

        <div className="flex items-end md:col-span-2">
          <Button className="w-full" onClick={handleReset} variant="secondary">
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            Clear Filters
          </Button>
        </div>
      </section>

      <Card className="overflow-hidden rounded-lg border-0 bg-surface-container-lowest">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full min-w-[1000px] border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low/50 dark:bg-white/5">
                <th className="px-8 py-5 min-w-[120px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Date
                </th>
                <th className="px-8 py-5 min-w-[250px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Description
                </th>
                <th className="px-8 py-5 min-w-[150px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Category
                </th>
                <th className="px-8 py-5 min-w-[160px] text-right text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Amount
                </th>
                <th className="px-8 py-5 min-w-[120px] text-center text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody
              className={`divide-y divide-surface-container-low dark:divide-white/5 transition-opacity duration-200 ${loading ? "opacity-50 pointer-events-none" : "opacity-100"}`}
            >
              {transactions.length > 0
                ? transactions.map((row) => (
                    <tr
                      key={row.id}
                      className="group transition-colors hover:bg-surface-container-low/30 dark:hover:bg-white/5"
                    >
                      <td className="px-8 py-6">
                        <span className="text-sm font-medium text-slate-400">{row.date}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-full"
                            style={row.styles.iconContainer}
                          >
                            <span className="material-symbols-outlined text-xl">{row.icon}</span>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-on-surface">{row.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span
                          className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                          style={row.styles.categoryBadge}
                        >
                          {row.category?.name || "Uncategorized"}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <span className={`text-sm font-bold ${row.amountClass}`}>
                          {row.formattedAmount}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-center gap-3 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                          <button
                            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            onClick={() =>
                              navigate(`/transactions/update/${row.id}`, {
                                state: { mode: "update", transaction: row },
                              })
                            }
                            type="button"
                            title="Edit"
                          >
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button
                            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            onClick={() => handleDelete(row)}
                            type="button"
                            title="Delete"
                          >
                            <span className="material-symbols-outlined text-lg">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                : !loading && (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-8 py-20 text-center text-on-surface-variant italic"
                      >
                        No transactions found for the selected filters.
                      </td>
                    </tr>
                  )}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        <div className="flex items-center justify-between border-t border-surface-container-low dark:border-white/5 bg-surface-container-low/20 dark:bg-white/5 px-8 py-6">
          <span className="text-xs font-medium text-slate-400">
            Showing {(pagination.currentPage - 1) * pagination.limit + 1} -{" "}
            {Math.min(pagination.currentPage * pagination.limit, pagination.total)} of{" "}
            {pagination.total} transactions
          </span>
          <div className="flex items-center gap-2">
            <button
              className={`flex h-8 w-8 items-center justify-center rounded-full border border-surface-container-high text-slate-500 transition-colors hover:bg-surface-container ${pagination.currentPage === 1 ? "opacity-30 pointer-events-none" : ""}`}
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              type="button"
            >
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>

            {generatePaginationNumbers().map((item, index) =>
              item === "..." ? (
                <span key={`dots-${index}`} className="mx-1 text-slate-400">
                  ...
                </span>
              ) : (
                <button
                  key={`page-${item}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${pagination.currentPage === item ? "bg-primary text-white" : "text-slate-500 hover:bg-surface-container"}`}
                  onClick={() => handlePageChange(item)}
                  type="button"
                >
                  {item}
                </button>
              ),
            )}

            <button
              className={`flex h-8 w-8 items-center justify-center rounded-full border border-surface-container-high text-slate-500 transition-colors hover:bg-surface-container ${pagination.currentPage === pagination.totalPages ? "opacity-30 pointer-events-none" : ""}`}
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              type="button"
            >
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Transactions;
