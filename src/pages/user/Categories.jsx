// File: src/pages/user/Categories.jsx
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import SelectDropdown from "../../components/common/SelectDropdown";
import categoryService from "../../services/categoryService";
import { showDeleteConfirm } from "../../utils/confirm";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";

// Removed initialCategories placeholder

const iconPool = [
  "restaurant",
  "shopping_bag",
  "directions_car",
  "bolt",
  "movie",
  "health_and_safety",
  "payments",
  "monitoring",
  "work",
  "local_cafe",
  "home",
  "receipt",
  "flight",
  "school",
  "card_giftcard",
  "family_restroom",
];

const colorOptions = [
  {
    id: "blue",
    inputHex: "#0058be",
    previewBg: "bg-blue-50",
    previewText: "text-blue-600",
    progressColor: "bg-blue-600",
    swatchClass: "bg-primary",
  },
  {
    id: "emerald",
    inputHex: "#10b981",
    previewBg: "bg-emerald-50",
    previewText: "text-emerald-600",
    progressColor: "bg-emerald-500",
    swatchClass: "bg-emerald-500",
  },
  {
    id: "red",
    inputHex: "#ef4444",
    previewBg: "bg-red-50",
    previewText: "text-red-600",
    progressColor: "bg-red-500",
    swatchClass: "bg-red-500",
  },
  {
    id: "orange",
    inputHex: "#f97316",
    previewBg: "bg-orange-50",
    previewText: "text-orange-600",
    progressColor: "bg-orange-500",
    swatchClass: "bg-orange-500",
  },
  {
    id: "purple",
    inputHex: "#9333ea",
    previewBg: "bg-purple-50",
    previewText: "text-purple-600",
    progressColor: "bg-purple-500",
    swatchClass: "bg-purple-500",
  },
  {
    id: "teal",
    inputHex: "#14b8a6",
    previewBg: "bg-teal-50",
    previewText: "text-teal-600",
    progressColor: "bg-teal-500",
    swatchClass: "bg-teal-500",
  },
  {
    id: "amber",
    inputHex: "#d97706",
    previewBg: "bg-amber-50",
    previewText: "text-amber-600",
    progressColor: "bg-amber-600",
    swatchClass: "bg-amber-600",
  },
  {
    id: "green",
    inputHex: "#16a34a",
    previewBg: "bg-green-50",
    previewText: "text-green-600",
    progressColor: "bg-green-600",
    swatchClass: "bg-green-600",
  },
];

const baseFormState = {
  colorId: "blue",
  color: "#0058be", // Default hex
  icon: "local_cafe",
  id: null,
  label: "",
  progressWidth: "w-[20%]",
  transactions: 0,
  type: "expense",
};

const FEATURED_ICON_COUNT = 6;
const FEATURED_COLOR_COUNT = 6;

const Categories = () => {
  const [tab, setTab] = useState("expense");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [formState, setFormState] = useState(baseFormState);
  const [iconSearch, setIconSearch] = useState("");
  const [showMoreIcons, setShowMoreIcons] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [errors, setErrors] = useState({});
  const iconPickerRef = useRef(null);
  const colorInputRef = useRef(null);

  // Pagination state
  const [pagination, setPagination] = useState({
    limit: 6,
    total: 0,
    totalPages: 0,
    currentPage: 1,
  });

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const offset = (pagination.currentPage - 1) * pagination.limit;
      const data = await categoryService.getCategories(tab, pagination.limit, offset);
      setCategories(data.items);
      setPagination((prev) => ({
        ...prev,
        total: data.total,
        totalPages: data.totalPages,
      }));
    } catch (error) {
      showToast.error(parseError(error, "Failed to fetch categories"));
    } finally {
      setLoading(false);
      setIsInitialLoad(false);
    }
  }, [tab, pagination.currentPage, pagination.limit]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleTabChange = (newTab) => {
    if (newTab !== tab) {
      setTab(newTab);
      setPagination((prev) => ({ ...prev, currentPage: 1 }));
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
    }
  };


  const filteredIcons = useMemo(() => {
    const normalized = iconSearch.trim().toLowerCase();
    if (!normalized) return iconPool;
    return iconPool.filter((icon) => icon.toLowerCase().includes(normalized));
  }, [iconSearch]);

  const featuredIcons = useMemo(() => filteredIcons.slice(0, FEATURED_ICON_COUNT), [filteredIcons]);

  const extraIcons = useMemo(() => filteredIcons.slice(FEATURED_ICON_COUNT), [filteredIcons]);

  const featuredColors = useMemo(() => colorOptions.slice(0, FEATURED_COLOR_COUNT), []);

  const currentColor = useMemo(() => {
    if (formState.colorId === "custom") {
      return {
        id: "custom",
        inputHex: formState.color,
        previewBg: "bg-surface-container-low",
        previewText: "text-primary",
      };
    }
    return colorOptions.find((color) => color.id === formState.colorId) || colorOptions[0];
  }, [formState.colorId, formState.color]);

  const handleCustomColorChange = (e) => {
    const newColor = e.target.value;
    setFormState((prev) => ({
      ...prev,
      color: newColor,
      colorId: "custom",
    }));
  };

  // Close icon picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (iconPickerRef.current && !iconPickerRef.current.contains(event.target)) {
        setShowMoreIcons(false);
      }
    };
    if (showMoreIcons) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMoreIcons]);

  const validateForm = (data) => {
    const newErrors = {};
    if (!data.label?.trim()) {
      newErrors.label = "Category name is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    const newState = { ...formState, [field]: value };
    setFormState(newState);
    if (errors[field]) {
      validateForm(newState);
    }
  };

  const openCreateModal = () => {
    setFormState({
      ...baseFormState,
      type: tab,
      color: colorOptions[0].inputHex, // Ensure default hex is set
    });
    setErrors({});
    setIconSearch("");
    setShowMoreIcons(false);
    setIsModalOpen(true);
    setModalMode("create");
  };

  const openEditModal = (category) => {
    setFormState({
      ...category,
      label: category.name, // Map name to label for the form field
      color:
        category.color ||
        colorOptions.find((c) => c.id === category.colorId)?.inputHex ||
        colorOptions[0].inputHex,
    });
    setErrors({});
    setIconSearch("");
    setShowMoreIcons(false);
    setIsModalOpen(true);
    setModalMode("edit");
  };

  const closeModal = () => {
    setShowMoreIcons(false);
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!isModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  const handleDelete = (category) => {
    showDeleteConfirm({
      itemName: category.name,
      onConfirm: async () => {
        try {
          await categoryService.deleteCategory(category.id);
          showToast.success("Category deleted successfully");
          // Refetch to get correct grid layout and total from API
          await fetchCategories();
        } catch (error) {
          showToast.error(parseError(error, "Failed to delete category"));
        }
      },
    });
  };

  const handleSave = async () => {
    const isValid = validateForm(formState);
    if (!isValid) return;

    const selectedColor = colorOptions.find((c) => c.id === formState.colorId);
    const payload = {
      name: formState.label,
      type: formState.type,
      icon: formState.icon,
      color:
        formState.colorId === "custom" ? formState.color : selectedColor?.inputHex || "#0058be",
    };

    try {
      setLoading(true);
      if (modalMode === "edit" && formState.id) {
        const updated = await categoryService.updateCategory(formState.id, payload);
        // Optimistic update for edit — grid layout unchanged
        setCategories((prev) =>
          prev.map((category) => (category.id === formState.id ? updated : category)),
        );
        showToast.success("Category updated successfully");
        closeModal();
      } else {
        await categoryService.createCategory(payload);
        showToast.success("Category created successfully");
        closeModal();
        // Refetch to get accurate total and proper grid layout from API
        await fetchCategories();
      }
    } catch (error) {
      showToast.error(parseError(error, "Failed to save category"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-14 pb-40">
      <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">
            Categories
          </h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            Organize your income and expenses your way with bespoke classification.
          </p>
        </div>
        <div className="glass-panel ambient-shadow rounded-lg border border-outline-variant/10 px-6 py-4">
          <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-primary">
            Total Categories
          </span>
          <span className="text-2xl font-black tracking-tighter text-on-surface">
            {pagination.total}
          </span>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            className={[
              "rounded-full px-8 py-3 text-sm font-bold transition-all",
              tab === "expense"
                ? "bg-primary text-white shadow-md"
                : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest",
            ].join(" ")}
            onClick={() => handleTabChange("expense")}
            type="button"
          >
            Expense
          </button>
          <button
            className={[
              "rounded-full px-8 py-3 text-sm font-bold transition-all",
              tab === "income"
                ? "bg-primary text-white shadow-md"
                : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest",
            ].join(" ")}
            onClick={() => handleTabChange("income")}
            type="button"
          >
            Income
          </button>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-primary/90"
          type="button"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Category
        </button>
      </section>

      <div
        className={`transition-all duration-300 ${
          loading && !isInitialLoad ? "opacity-50 pointer-events-none" : "opacity-100"
        }`}
      >
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {isInitialLoad
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-48 animate-pulse rounded-2xl bg-surface-container-low"
                />
              ))
            : categories.map((item) => (
                <Card
                  key={item.id}
                  className="group ambient-shadow relative rounded-2xl border border-transparent bg-surface-container-lowest p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl dark:border-white/5 dark:bg-[#121214] dark:hover:border-primary/30 dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                  style={{
                    "--glow-color": `${item.color}33`,
                  }}
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm transition-all duration-300 group-hover:scale-110 dark:shadow-[0_0_15px_var(--glow-color)]"
                      style={{
                        backgroundColor: item.color,
                      }}
                    >
                      <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    </div>
                    <div className="flex gap-1 opacity-100 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100">
                      <button
                        className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-primary dark:hover:bg-white/5"
                        onClick={() => openEditModal(item)}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button
                        className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-error dark:hover:bg-white/5"
                        onClick={() => handleDelete(item)}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-bold tracking-tight text-on-surface transition-colors group-hover:text-primary dark:text-[#f5f7fa]">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-1 w-1 rounded-full opacity-30"
                        style={{ backgroundColor: item.color }}
                      />
                      <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/70 dark:text-on-surface-variant/50">
                        {item.transactionsCount} transactions
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
        </section>

        {/* Pagination UI - Synced with Budget page but stabilized */}
        {!isInitialLoad && pagination.totalPages > 1 && (
          <section className="mt-8 flex items-center justify-between border-t border-surface-container-high pt-6">
            <span className="text-xs font-medium text-on-surface-variant">
              Showing {categories.length} of {pagination.total} categories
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

        {/* Empty State */}
        {!loading && categories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-6xl opacity-10 mb-4">category</span>
            <p className="text-lg font-medium">No categories found</p>
            <p className="text-sm opacity-60">Create a category to get started</p>
          </div>
        )}
      </div>

      {isModalOpen
        ? createPortal(
            <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm md:p-6">
              <div className="no-scrollbar flex max-h-[90vh] w-full max-w-4xl flex-col gap-0 overflow-y-auto rounded-lg bg-surface shadow-2xl md:flex-row">
                <div className="flex-1 border-b border-outline-variant/10 p-6 md:border-b-0 md:border-r md:p-10">
                  <div className="mb-6 flex items-start justify-between md:mb-8 md:items-center">
                    <h2 className="text-2xl font-extrabold text-on-surface md:text-3xl">
                      {modalMode === "edit" ? "Edit Category" : "New Category"}
                    </h2>
                    <button
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container"
                      onClick={closeModal}
                      type="button"
                    >
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        Category Name
                      </label>
                      <input
                        className={[
                          "w-full rounded-xl border bg-surface-container-low px-6 py-4 font-medium text-on-surface transition-all focus:ring-4",
                          errors.label
                            ? "border-error/30 ring-error/5 focus:border-error focus:ring-error/10"
                            : "border-transparent focus:border-primary focus:ring-primary/10",
                        ].join(" ")}
                        onBlur={() => validateForm(formState)}
                        onChange={(event) => handleInputChange("label", event.target.value)}
                        placeholder="e.g., Food, Transport, Rent"
                        type="text"
                        value={formState.label}
                      />
                      {errors.label && (
                        <p className="px-1 text-[11px] font-medium text-error/80">{errors.label}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                          Type
                        </label>
                        <SelectDropdown
                          name="categoryType"
                          value={formState.type}
                          onChange={(value) => handleInputChange("type", value)}
                          options={[
                            { label: "Expense", value: "expense" },
                            { label: "Income", value: "income" }
                          ]}
                          className="rounded-xl border border-transparent bg-surface-container-low px-6 py-4 font-medium text-on-surface transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 dark:bg-white/5 dark:focus:bg-white/10"
                          useDefaultButtonStyles={false}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                          Search Icon
                        </label>
                        <div className="relative">
                          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-sm text-on-surface-variant/60">
                            search
                          </span>
                          <input
                            className="w-full rounded-xl border-none bg-surface-container-low py-4 pl-10 pr-6 font-medium text-on-surface focus:ring-2 focus:ring-primary/20 dark:bg-white/5 dark:focus:bg-white/10"
                            onChange={(event) => setIconSearch(event.target.value)}
                            placeholder="Search..."
                            type="text"
                            value={iconSearch}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        Select Icon
                      </label>
                      <div className="relative" ref={iconPickerRef}>
                        <div className="grid grid-cols-7 gap-3">
                          {featuredIcons.map((icon) => (
                            <button
                              key={icon}
                              className={[
                                "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-200",
                                formState.icon === icon
                                  ? "bg-primary text-white shadow-lg shadow-primary/20 dark:shadow-primary/40"
                                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:scale-105 dark:bg-white/5 dark:text-on-surface-variant/80 dark:hover:bg-white/10",
                              ].join(" ")}
                              onClick={() => handleInputChange("icon", icon)}
                              type="button"
                            >
                              <span className="material-symbols-outlined">{icon}</span>
                            </button>
                          ))}
                          {extraIcons.length > 0 && (
                            <div className="relative">
                              <button
                                className={[
                                  "flex h-12 w-12 items-center justify-center rounded-xl border-2 border-dashed transition-all duration-500",
                                  showMoreIcons
                                    ? "border-primary bg-primary/5 text-primary scale-105"
                                    : "border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary",
                                ].join(" ")}
                                onClick={() => setShowMoreIcons((prev) => !prev)}
                                type="button"
                              >
                                <span
                                  className={[
                                    "material-symbols-outlined transition-transform duration-500 ease-out",
                                    showMoreIcons ? "rotate-[135deg]" : "",
                                  ].join(" ")}
                                >
                                  add
                                </span>
                              </button>

                              {showMoreIcons && (
                                <div className="absolute bottom-full right-0 z-[130] mb-4 w-72 animate-in fade-in slide-in-from-bottom-3 duration-300 ease-out">
                                  {/* Glassmorphism Arrow */}
                                  <div className="absolute -bottom-1.5 right-[18px] h-3 w-3 rotate-45 border-b border-r border-outline-variant/10 bg-surface/95" />

                                  <div className="relative overflow-hidden rounded-2xl border border-outline-variant/20 bg-surface/90 p-4 shadow-[0_-20px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                                    <div className="mb-3 flex items-center justify-between px-1">
                                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/40">
                                        Select Icon
                                      </span>
                                    </div>
                                    <div className="grid grid-cols-6 gap-2">
                                      {extraIcons.map((icon) => (
                                        <button
                                          key={`extra-${icon}`}
                                          className={[
                                            "flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200",
                                            formState.icon === icon
                                              ? "bg-primary/10 text-primary"
                                              : "text-on-surface-variant hover:bg-surface-container-high hover:scale-110",
                                          ].join(" ")}
                                          onClick={() => {
                                            handleInputChange("icon", icon);
                                            setShowMoreIcons(false);
                                          }}
                                          type="button"
                                        >
                                          <span className="material-symbols-outlined text-xl">
                                            {icon}
                                          </span>
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        Theme Color
                      </label>
                      <div className="flex flex-wrap items-center gap-4 gap-y-4 sm:gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                          {featuredColors.map((color) => (
                            <button
                              key={color.id}
                              className={[
                                "h-8 w-8 rounded-full transition-all duration-300 shadow-sm",
                                color.swatchClass,
                                formState.colorId === color.id
                                  ? "ring-4 ring-primary/20 scale-110 shadow-lg"
                                  : "hover:scale-125 hover:shadow-md",
                              ].join(" ")}
                              onClick={() =>
                                setFormState((prev) => ({
                                  ...prev,
                                  colorId: color.id,
                                  color: color.inputHex,
                                }))
                              }
                              title={color.id}
                              type="button"
                            />
                          ))}

                          {/* Advanced Custom Color Picker */}
                          <div className="relative flex items-center">
                            <input
                              ref={colorInputRef}
                              type="color"
                              className="invisible absolute inset-0 h-0 w-0"
                              value={formState.colorId === "custom" ? formState.color : "#0058be"}
                              onChange={handleCustomColorChange}
                            />
                            <button
                              className={[
                                "group flex h-8 w-8 items-center justify-center rounded-full border-2 border-dashed border-outline-variant transition-all duration-300 hover:border-primary",
                                formState.colorId === "custom"
                                  ? "border-solid shadow-lg scale-110"
                                  : "text-on-surface-variant",
                              ].join(" ")}
                              onClick={() => colorInputRef.current.click()}
                              title="Pick Custom Color"
                              type="button"
                              style={
                                formState.colorId === "custom"
                                  ? { backgroundColor: formState.color, borderColor: "white" }
                                  : {}
                              }
                            >
                              <span
                                className={[
                                  "material-symbols-outlined text-sm transition-colors",
                                  formState.colorId === "custom"
                                    ? "text-white"
                                    : "group-hover:text-primary",
                                ].join(" ")}
                              >
                                palette
                              </span>
                            </button>
                          </div>
                        </div>

                        <div className="flex w-max items-center gap-2 rounded-full bg-surface-container-low px-4 py-1.5 ring-1 ring-outline-variant/10">
                          <div
                            className="h-3 w-3 rounded-full border border-white/20 shadow-sm"
                            style={{
                              backgroundColor:
                                formState.colorId === "custom"
                                  ? formState.color
                                  : currentColor.inputHex,
                            }}
                          />
                          <span className="text-[10px] font-mono font-bold tracking-wider text-on-surface-variant">
                            {formState.color?.toUpperCase() || currentColor.inputHex.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex w-full flex-col justify-between rounded-b-lg bg-surface-container-low p-6 md:w-80 md:rounded-r-lg md:rounded-bl-none md:p-10">
                  <div>
                    <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Live Preview
                    </h3>
                    <Card
                      className="mb-8 flex items-center gap-5 rounded-lg border-0 bg-surface-container-lowest p-6 shadow-xl shadow-primary/5 dark:bg-[#121214] dark:border dark:border-white/5"
                      style={{
                        "--preview-glow": `${
                          formState.colorId === "custom" ? formState.color : currentColor.inputHex
                        }33`,
                      }}
                    >
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 dark:text-white dark:shadow-[0_0_20px_var(--preview-glow)]"
                        style={{
                          backgroundColor:
                            formState.colorId === "custom"
                              ? formState.color
                              : currentColor.inputHex,
                          color: formState.colorId === "custom" ? "white" : "white", // Forcing white in logic below but keeping style clean
                        }}
                      >
                        <span className="material-symbols-outlined material-symbols-filled text-2xl">
                          {formState.icon}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-on-surface dark:text-[#f5f7fa]">
                          {formState.label || "New Category"}
                        </h3>
                        <p className="text-xs font-medium text-on-surface-variant/70 dark:text-on-surface-variant/50">
                          {formState.transactions} transactions
                        </p>
                      </div>
                    </Card>
                    <div className="space-y-3 rounded-xl border border-outline-variant/20 bg-surface-container-low/50 p-4">
                      <p className="text-xs leading-relaxed text-on-surface-variant">
                        This {formState.type} category helps you track repeated merchant patterns
                        and can be auto-suggested by Vault AI.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <Button
                      className="w-full py-4"
                      disabled={
                        Object.keys(errors).length > 0 || !formState.label?.trim() || loading
                      }
                      onClick={handleSave}
                    >
                      {modalMode === "edit" ? "Update Category" : "Save Category"}
                    </Button>
                    <Button className="w-full py-4" onClick={closeModal} variant="secondary">
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
};

export default Categories;
