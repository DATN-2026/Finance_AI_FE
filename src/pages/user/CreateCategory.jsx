// File: src/pages/user/CreateCategory.jsx
import { useMemo, useState } from "react";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

const categories = [
  {
    colorClass: "bg-emerald-50 text-emerald-600",
    icon: "restaurant",
    label: "Food",
    transactions: 25,
  },
  {
    colorClass: "bg-purple-50 text-purple-600",
    icon: "shopping_bag",
    label: "Shopping",
    transactions: 12,
  },
  { colorClass: "bg-orange-50 text-orange-600", icon: "receipt", label: "Bills", transactions: 8 },
  { colorClass: "bg-blue-50 text-blue-600", icon: "flight", label: "Travel", transactions: 4 },
  {
    colorClass: "bg-rose-50 text-rose-600",
    icon: "theater_comedy",
    label: "Entertainment",
    transactions: 18,
  },
];

const iconPool = [
  "local_cafe",
  "fastfood",
  "shopping_cart",
  "home",
  "directions_car",
  "fitness_center",
];
const colorOptions = [
  {
    id: "blue",
    inputHex: "#0058be",
    previewBg: "bg-blue-50",
    previewText: "text-blue-600",
    swatchClass: "bg-[#0058be]",
  },
  {
    id: "emerald",
    inputHex: "#10b981",
    previewBg: "bg-emerald-50",
    previewText: "text-emerald-600",
    swatchClass: "bg-[#10b981]",
  },
  {
    id: "red",
    inputHex: "#ef4444",
    previewBg: "bg-red-50",
    previewText: "text-red-600",
    swatchClass: "bg-[#ef4444]",
  },
  {
    id: "amber",
    inputHex: "#f59e0b",
    previewBg: "bg-amber-50",
    previewText: "text-amber-600",
    swatchClass: "bg-[#f59e0b]",
  },
  {
    id: "purple",
    inputHex: "#a855f7",
    previewBg: "bg-purple-50",
    previewText: "text-purple-600",
    swatchClass: "bg-[#a855f7]",
  },
  {
    id: "teal",
    inputHex: "#14b8a6",
    previewBg: "bg-teal-50",
    previewText: "text-teal-600",
    swatchClass: "bg-[#14b8a6]",
  },
];

const CreateCategory = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [categoryName, setCategoryName] = useState("Coffee & Snacks");
  const [categoryType, setCategoryType] = useState("Expense");
  const [selectedColor, setSelectedColor] = useState("blue");
  const [selectedIcon, setSelectedIcon] = useState("local_cafe");
  const [iconSearch, setIconSearch] = useState("");

  const filteredIcons = useMemo(() => {
    const normalized = iconSearch.trim().toLowerCase();
    if (!normalized) return iconPool;
    return iconPool.filter((icon) => icon.toLowerCase().includes(normalized));
  }, [iconSearch]);

  const currentColor = useMemo(
    () => colorOptions.find((color) => color.id === selectedColor) || colorOptions[0],
    [selectedColor],
  );

  return (
    <div className="space-y-12 pb-6">
      <section className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-[3.5rem] font-extrabold leading-tight tracking-tight text-on-surface">
            Categories
          </h1>
          <p className="mt-2 text-lg font-medium text-on-surface-variant">
            Organize your income and expenses your way
          </p>
        </div>
        <Button className="px-8 py-4" onClick={() => setIsModalOpen(true)}>
          <span className="material-symbols-outlined">add</span>
          Add Category
        </Button>
      </section>

      <section className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((item, index) => (
          <Card
            key={item.label}
            className={[
              "group flex items-center justify-between rounded-lg border-0 bg-surface-container-lowest p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200",
              index % 2 === 1 ? "translate-y-3" : "",
            ].join(" ")}
          >
            <div className="flex items-center gap-5">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.colorClass}`}
              >
                <span className="material-symbols-outlined material-symbols-filled text-3xl">
                  {item.icon}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">{item.label}</h3>
                <p className="text-sm font-medium text-slate-400">
                  {item.transactions} transactions
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-primary"
                type="button"
              >
                <span className="material-symbols-outlined text-xl">edit</span>
              </button>
              <button
                className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-error"
                type="button"
              >
                <span className="material-symbols-outlined text-xl">delete</span>
              </button>
            </div>
          </Card>
        ))}

        <button
          className="flex min-h-[100px] items-center justify-center gap-3 rounded-lg border-2 border-dashed border-slate-200 p-6 text-slate-400 transition-all hover:border-primary/30 hover:bg-slate-50 hover:text-primary"
          onClick={() => setIsModalOpen(true)}
          type="button"
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span className="font-bold">Add Category</span>
        </button>
      </section>

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 p-6 backdrop-blur-sm">
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-y-auto rounded-lg bg-surface shadow-2xl md:flex-row">
            <div className="flex-1 border-r border-outline-variant/10 p-10">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-3xl font-extrabold">New Category</h2>
                <button
                  className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100"
                  onClick={() => setIsModalOpen(false)}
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
                    onChange={(event) => setCategoryName(event.target.value)}
                    type="text"
                    value={categoryName}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Type
                    </label>
                    <select
                      className="w-full appearance-none rounded-xl border-none bg-surface-container-low px-6 py-4 font-medium text-on-surface focus:ring-2 focus:ring-primary/20"
                      onChange={(event) => setCategoryType(event.target.value)}
                      value={categoryType}
                    >
                      <option>Expense</option>
                      <option>Income</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Search Icon
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">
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
                  <div className="grid grid-cols-6 gap-3">
                    {filteredIcons.map((icon) => (
                      <button
                        key={icon}
                        className={[
                          "flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
                          selectedIcon === icon
                            ? "bg-primary text-white shadow-lg shadow-primary/20"
                            : "bg-surface-container-low text-slate-400 hover:bg-surface-container-high",
                        ].join(" ")}
                        onClick={() => setSelectedIcon(icon)}
                        type="button"
                      >
                        <span className="material-symbols-outlined">{icon}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="px-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                    Color Palette
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    {colorOptions.map((color) => (
                      <button
                        key={color.id}
                        className={[
                          "h-8 w-8 rounded-full transition-all",
                          color.swatchClass,
                          selectedColor === color.id ? "ring-4 ring-primary/20" : "hover:scale-110",
                        ].join(" ")}
                        onClick={() => setSelectedColor(color.id)}
                        type="button"
                      />
                    ))}
                    <div className="mx-1 h-8 w-px bg-slate-200" />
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
                </div>
              </div>
            </div>

            <div className="w-full bg-surface-container-low p-10 md:w-80">
              <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                Live Preview
              </h3>
              <Card className="mb-8 flex items-center gap-5 rounded-lg border-0 bg-surface-container-lowest p-6 shadow-xl shadow-slate-200/50">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${currentColor.previewBg} ${currentColor.previewText}`}
                >
                  <span className="material-symbols-outlined material-symbols-filled text-2xl">
                    {selectedIcon}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-on-surface">{categoryName || "New Category"}</h3>
                  <p className="text-xs font-medium text-slate-400">0 transactions</p>
                </div>
              </Card>

              <div className="space-y-3 rounded-xl border border-white/60 bg-white/40 p-4">
                <p className="text-xs leading-relaxed text-on-surface-variant">
                  This {categoryType.toLowerCase()} category helps you track repeated merchant
                  patterns and can be auto-suggested by Vault AI.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <Button className="w-full py-4">Save Category</Button>
                <Button
                  className="w-full py-4"
                  onClick={() => setIsModalOpen(false)}
                  variant="secondary"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default CreateCategory;
