// File: src/pages/user/Categories.jsx
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

const initialCategories = [
  {
    colorId: "blue",
    icon: "restaurant",
    id: "cat-food",
    label: "Food & Dining",
    progressWidth: "w-[65%]",
    transactions: 128,
    type: "expense",
  },
  {
    colorId: "purple",
    icon: "shopping_bag",
    id: "cat-shopping",
    label: "Shopping",
    progressWidth: "w-[42%]",
    transactions: 84,
    type: "expense",
  },
  {
    colorId: "green",
    icon: "directions_car",
    id: "cat-transport",
    label: "Transport",
    progressWidth: "w-[28%]",
    transactions: 56,
    type: "expense",
  },
  {
    colorId: "orange",
    icon: "bolt",
    id: "cat-utilities",
    label: "Utilities",
    progressWidth: "w-[15%]",
    transactions: 12,
    type: "expense",
  },
  {
    colorId: "teal",
    icon: "movie",
    id: "cat-entertainment",
    label: "Entertainment",
    progressWidth: "w-[35%]",
    transactions: 31,
    type: "expense",
  },
  {
    colorId: "red",
    icon: "medical_services",
    id: "cat-health",
    label: "Healthcare",
    progressWidth: "w-[10%]",
    transactions: 8,
    type: "expense",
  },
  {
    colorId: "blue",
    icon: "payments",
    id: "cat-salary",
    label: "Salary",
    progressWidth: "w-[88%]",
    transactions: 14,
    type: "income",
  },
  {
    colorId: "emerald",
    icon: "monitoring",
    id: "cat-investments",
    label: "Investments",
    progressWidth: "w-[58%]",
    transactions: 11,
    type: "income",
  },
  {
    colorId: "amber",
    icon: "work",
    id: "cat-consulting",
    label: "Consulting",
    progressWidth: "w-[34%]",
    transactions: 6,
    type: "income",
  },
];

const iconPool = [
  "restaurant",
  "shopping_bag",
  "directions_car",
  "bolt",
  "movie",
  "medical_services",
  "payments",
  "monitoring",
  "work",
  "local_cafe",
  "fastfood",
  "home",
  "receipt",
  "flight",
  "theater_comedy",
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
  const [categories, setCategories] = useState(initialCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [formState, setFormState] = useState(baseFormState);
  const [iconSearch, setIconSearch] = useState("");
  const [showMoreIcons, setShowMoreIcons] = useState(false);
  const [showMoreColors, setShowMoreColors] = useState(false);

  const visibleItems = useMemo(
    () => categories.filter((category) => category.type === tab),
    [categories, tab],
  );

  const filteredIcons = useMemo(() => {
    const normalized = iconSearch.trim().toLowerCase();
    if (!normalized) return iconPool;
    return iconPool.filter((icon) => icon.toLowerCase().includes(normalized));
  }, [iconSearch]);

  const featuredIcons = useMemo(() => filteredIcons.slice(0, FEATURED_ICON_COUNT), [filteredIcons]);

  const extraIcons = useMemo(() => filteredIcons.slice(FEATURED_ICON_COUNT), [filteredIcons]);

  const featuredColors = useMemo(() => colorOptions.slice(0, FEATURED_COLOR_COUNT), []);

  const extraColors = useMemo(() => colorOptions.slice(FEATURED_COLOR_COUNT), []);

  const currentColor = useMemo(
    () => colorOptions.find((color) => color.id === formState.colorId) || colorOptions[0],
    [formState.colorId],
  );

  const openCreateModal = () => {
    setModalMode("create");
    setFormState({
      ...baseFormState,
      type: tab,
    });
    setIconSearch("");
    setShowMoreIcons(false);
    setShowMoreColors(false);
    setIsModalOpen(true);
  };

  const openEditModal = (category) => {
    setModalMode("edit");
    setFormState({ ...category });
    setIconSearch("");
    setShowMoreIcons(false);
    setShowMoreColors(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setShowMoreIcons(false);
    setShowMoreColors(false);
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

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((category) => category.id !== id));
  };

  const handleSave = () => {
    const normalizedLabel = formState.label.trim();
    if (!normalizedLabel) return;

    if (modalMode === "edit" && formState.id) {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === formState.id ? { ...formState, label: normalizedLabel } : category,
        ),
      );
    } else {
      const newCategory = {
        ...formState,
        id: `cat-${Date.now()}`,
        label: normalizedLabel,
      };
      setCategories((prev) => [newCategory, ...prev]);
    }

    closeModal();
  };

  const getColorById = (colorId) =>
    colorOptions.find((color) => color.id === colorId) || colorOptions[0];

  return (
    <div className="space-y-14 pb-40">
      <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[clamp(1.8rem,2.8vw,2.35rem)] font-extrabold tracking-tight text-on-surface">Categories</h1>
          <p className="mt-1 text-[clamp(0.8rem,1.1vw,0.92rem)] text-on-surface-variant">
            Organize your income and expenses your way with bespoke classification.
          </p>
        </div>
        <div className="glass-panel ambient-shadow rounded-lg border border-outline-variant/10 px-6 py-4">
          <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-primary">
            Total Categories
          </span>
          <span className="text-2xl font-black tracking-tighter text-on-surface">{categories.length}</span>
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
            onClick={() => setTab("expense")}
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
            onClick={() => setTab("income")}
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

      <section className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {visibleItems.map((item) => {
          const itemColor = getColorById(item.colorId);
          return (
            <Card
              key={item.id}
              className="group ambient-shadow relative rounded-lg border-0 bg-surface-container-lowest p-8 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 flex items-start justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${itemColor.previewBg} ${itemColor.previewText} `}
                >
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    className="p-2 text-on-surface-variant transition-colors hover:text-primary"
                    onClick={() => openEditModal(item)}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                  <button
                    className="p-2 text-on-surface-variant transition-colors hover:text-error"
                    onClick={() => handleDelete(item.id)}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </div>
              <h3 className="mb-1 text-xl font-bold text-on-surface">{item.label}</h3>
              <p className="text-sm font-medium text-on-surface-variant">
                {item.transactions} transactions
              </p>
              <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
                <div
                  className={`h-full rounded-full ${itemColor.progressColor} ${item.progressWidth}`}
                />
              </div>
            </Card>
          );
        })}
      </section>

      <section className="mt-1 flex items-center justify-between border-t border-outline-variant/10 pt-6">
        <span className="text-xs font-medium text-on-surface-variant/70">
          Showing 1-6 of 24 categories
        </span>
        <div className="flex items-center gap-2">
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant/30 text-on-surface-variant opacity-30"
            disabled
            type="button"
          >
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-sm"
            type="button"
          >
            1
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium text-on-surface-variant transition-colors hover:bg-surface-container"
            type="button"
          >
            2
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant/30 text-on-surface-variant transition-colors hover:bg-surface-container"
            type="button"
          >
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </section>



      {isModalOpen
        ? createPortal(
            <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
              <div className="flex max-h-[921px] w-full max-w-4xl flex-col gap-0 overflow-y-auto rounded-lg bg-surface shadow-2xl md:flex-row">
                <div className="flex-1 border-r border-outline-variant/10 p-10">
                  <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-3xl font-extrabold text-on-surface">
                      {modalMode === "edit" ? "Edit Category" : "New Category"}
                    </h2>
                    <button
                      className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container"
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
                        className="w-full rounded-xl border-none bg-surface-container-low px-6 py-4 font-medium text-on-surface focus:ring-2 focus:ring-primary/20"
                        onChange={(event) =>
                          setFormState((prev) => ({ ...prev, label: event.target.value }))
                        }
                        type="text"
                        value={formState.label}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                          Type
                        </label>
                        <select
                          className="w-full appearance-none rounded-xl border-none bg-surface-container-low px-6 py-4 font-medium text-on-surface focus:ring-2 focus:ring-primary/20"
                          onChange={(event) =>
                            setFormState((prev) => ({ ...prev, type: event.target.value }))
                          }
                          value={formState.type}
                        >
                          <option value="expense">Expense</option>
                          <option value="income">Income</option>
                        </select>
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
                            className="w-full rounded-xl border-none bg-surface-container-low py-4 pl-10 pr-6 font-medium text-on-surface focus:ring-2 focus:ring-primary/20"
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
                      <div className="relative">
                        <div className="grid grid-cols-7 gap-3">
                          {featuredIcons.map((icon) => (
                            <button
                              key={icon}
                              className={[
                                "flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
                                formState.icon === icon
                                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                                  : "bg-surface-container-low text-on-surface-variant",
                              ].join(" ")}
                              onClick={() => setFormState((prev) => ({ ...prev, icon }))}
                              type="button"
                            >
                              <span className="material-symbols-outlined">{icon}</span>
                            </button>
                          ))}
                          {extraIcons.length > 0 ? (
                            <button
                              className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-outline-variant text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                              onClick={() => {
                                setShowMoreIcons((prev) => !prev);
                                setShowMoreColors(false);
                              }}
                              type="button"
                            >
                              <span className="material-symbols-outlined">add</span>
                            </button>
                          ) : null}
                        </div>
                        {showMoreIcons && extraIcons.length > 0 ? (
                          <div className="absolute left-0 right-0 top-full z-30 mt-3 rounded-xl border border-outline-variant/30 bg-surface p-4 shadow-2xl">
                            <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">
                              More Icons
                            </div>
                            <div className="grid grid-cols-6 gap-3">
                              {extraIcons.map((icon) => (
                                <button
                                  key={`extra-${icon}`}
                                  className={[
                                    "flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
                                    formState.icon === icon
                                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                                      : "bg-surface-container-low text-on-surface-variant",
                                  ].join(" ")}
                                  onClick={() => setFormState((prev) => ({ ...prev, icon }))}
                                  type="button"
                                >
                                  <span className="material-symbols-outlined">{icon}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        Color Palette
                      </label>
                      <div className="relative">
                        <div className="flex flex-wrap items-center gap-3">
                          {featuredColors.map((color) => (
                            <button
                              key={color.id}
                              className={[
                                "h-8 w-8 rounded-full transition-all",
                                color.swatchClass,
                                formState.colorId === color.id
                                  ? "ring-4 ring-primary/20"
                                  : "hover:scale-110",
                              ].join(" ")}
                              onClick={() =>
                                setFormState((prev) => ({ ...prev, colorId: color.id }))
                              }
                              type="button"
                            />
                          ))}
                          {extraColors.length > 0 ? (
                            <button
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-outline-variant text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                              onClick={() => {
                                setShowMoreColors((prev) => !prev);
                                setShowMoreIcons(false);
                              }}
                              type="button"
                            >
                              <span className="material-symbols-outlined text-base">add</span>
                            </button>
                          ) : null}
                          <div className="mx-1 h-8 w-px bg-outline-variant/30" />
                          <div className="relative">
                            <input
                              className="w-32 rounded-full border-none bg-surface-container-low px-4 py-1.5 text-xs font-bold text-on-surface-variant focus:ring-0"
                              readOnly
                              type="text"
                              value={currentColor.inputHex}
                            />
                            <div
                              className={`absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-white ${currentColor.swatchClass}`}
                            />
                          </div>
                        </div>
                        {showMoreColors && extraColors.length > 0 ? (
                          <div className="absolute left-0 top-full z-30 mt-3 rounded-xl border border-outline-variant/30 bg-surface p-4 shadow-2xl">
                            <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">
                              More Colors
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                              {extraColors.map((color) => (
                                <button
                                  key={`extra-color-${color.id}`}
                                  className={[
                                    "h-8 w-8 rounded-full transition-all",
                                    color.swatchClass,
                                    formState.colorId === color.id
                                      ? "ring-4 ring-primary/20"
                                      : "hover:scale-110",
                                  ].join(" ")}
                                  onClick={() =>
                                    setFormState((prev) => ({ ...prev, colorId: color.id }))
                                  }
                                  type="button"
                                />
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex w-full flex-col justify-between rounded-r-lg bg-surface-container-low p-10 md:w-80">
                  <div>
                    <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Live Preview
                    </h3>
                    <Card className="mb-8 flex items-center gap-5 rounded-lg border-0 bg-surface-container-lowest p-6 shadow-xl shadow-primary/5">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${currentColor.previewBg} ${currentColor.previewText}`}
                      >
                        <span className="material-symbols-outlined material-symbols-filled text-2xl">
                          {formState.icon}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-on-surface">
                          {formState.label || "New Category"}
                        </h3>
                        <p className="text-xs font-medium text-on-surface-variant/70">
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
                    <Button className="w-full py-4" onClick={handleSave}>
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
