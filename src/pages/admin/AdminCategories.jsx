import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AdminActionMenu,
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
import adminCategoryService from "../../services/adminCategoryService";
import adminUserService from "../../services/adminUserService";
import { showConfirm } from "../../utils/confirm";
import {
  formatAdminDateTime,
  formatAdminNumber,
  getAdminItems,
  getAdminMeta,
} from "../../utils/admin";
import { parseError } from "../../utils/error";
import { showToast } from "../../utils/toast";

const defaultFilters = {
  is_active: "",
  limit: 10,
  offset: 0,
  search: "",
  type: "",
};

const userCategoryFilters = {
  is_active: "",
  limit: 10,
  offset: 0,
  search: "",
  type: "",
  user_id: "",
};

const categoryTabs = [
  { id: "defaults", label: "Default Categories" },
  { id: "userCategories", label: "User Categories" },
  { id: "sync", label: "Sync Defaults" },
];

const ColorSwatch = ({ color }) => (
  <span
    className="inline-flex h-8 w-8 rounded-full border border-white/20 shadow-lg"
    style={{ backgroundColor: color || "#60a5fa" }}
  />
);

const defaultCategoryFormState = (category = {}) => ({
  color: category.color || "#3b82f6",
  icon: category.icon || "category",
  is_active: String(category.is_active ?? true),
  name: category.name || "",
  sort_order: String(category.sort_order ?? 0),
  type: category.type || "expense",
});

const DefaultCategoryForm = ({ category, loading, mode, onSave, onToggleActive }) => {
  const [form, setForm] = useState(() => defaultCategoryFormState(category));

  const updateForm = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    onSave({
      color: form.color.trim(),
      icon: form.icon.trim(),
      is_active: form.is_active === "true",
      name: form.name.trim(),
      sort_order: Number(form.sort_order || 0),
      type: form.type,
    });
  };

  const isEdit = mode === "edit";

  return (
    <AdminPanel className="mt-5 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black text-white">
            {isEdit ? "Edit Default Category" : "Create Default Category"}
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            Configure the category options used when setting up user workspaces.
          </p>
        </div>
        <ColorSwatch color={form.color} />
      </div>

      <form className="mt-4 grid grid-cols-1 gap-3" onSubmit={submitForm}>
        <AdminTextInput
          label="Name"
          onChange={(event) => updateForm("name", event.target.value)}
          required
          value={form.name}
        />
        <AdminSelect
          label="Type"
          onChange={(event) => updateForm("type", event.target.value)}
          value={form.type}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </AdminSelect>
        <AdminTextInput
          label="Icon"
          onChange={(event) => updateForm("icon", event.target.value)}
          placeholder="material icon name"
          value={form.icon}
        />
        <AdminTextInput
          label="Color"
          onChange={(event) => updateForm("color", event.target.value)}
          placeholder="#3b82f6"
          value={form.color}
        />
        <AdminTextInput
          label="Sort Order"
          onChange={(event) => updateForm("sort_order", event.target.value)}
          type="number"
          value={form.sort_order}
        />
        <AdminSelect
          label="Active"
          onChange={(event) => updateForm("is_active", event.target.value)}
          value={form.is_active}
        >
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </AdminSelect>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            className="h-[46px] flex-1 rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={Boolean(loading)}
            type="submit"
          >
            {loading === "save" ? "Saving..." : isEdit ? "Save Changes" : "Create Category"}
          </button>
          {isEdit ? (
            <button
              className="h-[46px] flex-1 rounded-2xl bg-amber-400/15 px-5 text-sm font-black text-amber-100 ring-1 ring-amber-300/20 transition-all hover:bg-amber-400/20 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={Boolean(loading)}
              onClick={onToggleActive}
              type="button"
            >
              {loading === "toggle"
                ? "Updating..."
                : category.is_active
                  ? "Deactivate Template"
                  : "Activate Template"}
            </button>
          ) : null}
        </div>
      </form>
    </AdminPanel>
  );
};

const AdminCategories = () => {
  const [activeTab, setActiveTab] = useState("defaults");
  const [defaultState, setDefaultState] = useState({ data: null, error: "", loading: true });
  const [userState, setUserState] = useState({ data: null, error: "", loading: false });
  const [defaultCategoryFilters, setDefaultCategoryFilters] = useState(defaultFilters);
  const [userFilters, setUserFilters] = useState(userCategoryFilters);
  const [selectedDefault, setSelectedDefault] = useState(null);
  const [defaultDrawerMode, setDefaultDrawerMode] = useState("");
  const [mutationAction, setMutationAction] = useState("");
  const [syncForm, setSyncForm] = useState({
    default_category_id: "",
    scope: "all_users",
    user_id: "",
  });
  const [syncUserSearch, setSyncUserSearch] = useState("");
  const [syncUserOptions, setSyncUserOptions] = useState([]);
  const [syncUserSearchOpen, setSyncUserSearchOpen] = useState(false);
  const [syncUserSearchLoading, setSyncUserSearchLoading] = useState(false);
  const [selectedSyncUser, setSelectedSyncUser] = useState(null);
  const [syncResult, setSyncResult] = useState(null);
  const syncUserSearchRef = useRef(null);

  const defaultCategories = getAdminItems(defaultState.data);
  const userCategories = getAdminItems(userState.data);
  const defaultMeta = getAdminMeta(defaultState.data, defaultCategoryFilters.limit);
  const userMeta = getAdminMeta(userState.data, userFilters.limit);
  const debouncedDefaultSearch = useDebouncedValue(defaultCategoryFilters.search);
  const debouncedUserSearch = useDebouncedValue(userFilters.search);
  const debouncedSyncUserSearch = useDebouncedValue(syncUserSearch, 300);

  const defaultParams = useMemo(() => {
    const params = {
      limit: defaultCategoryFilters.limit,
      offset: defaultCategoryFilters.offset,
    };
    if (debouncedDefaultSearch) params.search = debouncedDefaultSearch;
    if (defaultCategoryFilters.type) params.type = defaultCategoryFilters.type;
    if (defaultCategoryFilters.is_active) params.is_active = defaultCategoryFilters.is_active;
    return params;
  }, [
    debouncedDefaultSearch,
    defaultCategoryFilters.is_active,
    defaultCategoryFilters.limit,
    defaultCategoryFilters.offset,
    defaultCategoryFilters.type,
  ]);

  const userParams = useMemo(() => {
    const params = {
      limit: userFilters.limit,
      offset: userFilters.offset,
    };
    if (debouncedUserSearch) params.search = debouncedUserSearch;
    if (userFilters.type) params.type = userFilters.type;
    if (userFilters.is_active) params.is_active = userFilters.is_active;
    if (userFilters.user_id) params.user_id = userFilters.user_id;
    return params;
  }, [
    debouncedUserSearch,
    userFilters.is_active,
    userFilters.limit,
    userFilters.offset,
    userFilters.type,
    userFilters.user_id,
  ]);

  const fetchDefaults = useCallback(async () => {
    setDefaultState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminCategoryService.getDefaultCategories(defaultParams);
      setDefaultState({ data, error: "", loading: false });
    } catch (error) {
      setDefaultState({
        data: null,
        error: parseError(error, "Failed to load default categories."),
        loading: false,
      });
    }
  }, [defaultParams]);

  const fetchUserCategories = useCallback(async () => {
    if (activeTab !== "userCategories") return;
    setUserState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminCategoryService.getUserCategories(userParams);
      setUserState({ data, error: "", loading: false });
    } catch (error) {
      setUserState({
        data: null,
        error: parseError(error, "Failed to load user categories."),
        loading: false,
      });
    }
  }, [activeTab, userParams]);

  useEffect(() => {
    const timer = window.setTimeout(fetchDefaults, 0);
    return () => window.clearTimeout(timer);
  }, [fetchDefaults]);

  useEffect(() => {
    const timer = window.setTimeout(fetchUserCategories, 0);
    return () => window.clearTimeout(timer);
  }, [fetchUserCategories]);

  useEffect(() => {
    let active = true;

    const fetchSyncUsers = async () => {
      if (
        activeTab !== "sync" ||
        syncForm.scope !== "single_user" ||
        !syncUserSearchOpen ||
        !debouncedSyncUserSearch.trim()
      ) {
        if (active) setSyncUserOptions([]);
        return;
      }

      setSyncUserSearchLoading(true);
      try {
        const response = await adminUserService.getUsers({
          limit: 5,
          search: debouncedSyncUserSearch.trim(),
        });
        if (active) setSyncUserOptions(getAdminItems(response));
      } catch {
        if (active) setSyncUserOptions([]);
      } finally {
        if (active) setSyncUserSearchLoading(false);
      }
    };

    fetchSyncUsers();
    return () => {
      active = false;
    };
  }, [
    activeTab,
    debouncedSyncUserSearch,
    syncForm.scope,
    syncUserSearchOpen,
  ]);

  useEffect(() => {
    if (!syncUserSearchOpen) return undefined;

    const handleMouseDown = (event) => {
      if (!syncUserSearchRef.current?.contains(event.target)) {
        setSyncUserSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [syncUserSearchOpen]);

  const defaultStats = useMemo(() => {
    const apiStats = defaultState.data?.stats;
    if (apiStats) {
      return {
        active: apiStats.total_active_defaults ?? 0,
        expense: apiStats.total_expense_types ?? 0,
        income: apiStats.total_income_types ?? 0,
        total: apiStats.total_default_templates ?? 0,
      };
    }

    const active = defaultCategories.filter((category) => category.is_active).length;
    const expense = defaultCategories.filter((category) => category.type === "expense").length;
    return {
      active,
      expense,
      income: defaultCategories.length - expense,
      total: defaultCategories.length,
    };
  }, [defaultCategories, defaultState.data]);

  const updateDefaultFilter = (name, value) => {
    setDefaultCategoryFilters((prev) => ({ ...prev, [name]: value, offset: 0 }));
  };

  const updateUserFilter = (name, value) => {
    setUserFilters((prev) => ({ ...prev, [name]: value, offset: 0 }));
  };

  const handleTabChange = (nextTab) => {
    if (activeTab !== nextTab) {
      // Reset all filters to their initial state when switching tabs
      setDefaultCategoryFilters(defaultFilters);
      setUserFilters(userCategoryFilters);
      setSyncUserSearchOpen(false);
      setActiveTab(nextTab);
    }
  };

  const closeDefaultDrawer = useCallback(() => {
    setSelectedDefault(null);
    setDefaultDrawerMode("");
  }, []);

  const openCreateDefault = () => {
    setSelectedDefault(null);
    setDefaultDrawerMode("create");
  };

  const openEditDefault = (category) => {
    setSelectedDefault(category);
    setDefaultDrawerMode("edit");
  };

  const handleSaveDefault = async (payload) => {
    if (!payload.name) {
      showToast.warning("Category name is required.");
      return;
    }

    try {
      setMutationAction("save");
      const saved =
        defaultDrawerMode === "edit" && selectedDefault?.id
          ? await adminCategoryService.updateDefaultCategory(selectedDefault.id, payload)
          : await adminCategoryService.createDefaultCategory(payload);

      showToast.success(
        defaultDrawerMode === "edit"
          ? "Default category updated successfully."
          : "Default category created successfully.",
      );
      setSelectedDefault(saved);
      setDefaultDrawerMode("edit");
      await fetchDefaults();
    } catch (error) {
      showToast.error(parseError(error, "Failed to save default category."));
    } finally {
      setMutationAction("");
    }
  };

  const handleToggleDefaultActive = async (category) => {
    try {
      setMutationAction("toggle");
      const updated = await adminCategoryService.updateDefaultCategory(category.id, {
        is_active: !category.is_active,
      });
      showToast.success(
        updated.is_active ? "Default category activated." : "Default category deactivated.",
      );
      setSelectedDefault(updated);
      await fetchDefaults();
    } catch (error) {
      showToast.error(parseError(error, "Failed to update default category status."));
    } finally {
      setMutationAction("");
    }
  };

  const confirmToggleDefaultActive = (category) => {
    showConfirm({
      confirmButtonColor: category.is_active ? "#d97706" : "#10b981",
      confirmText: category.is_active ? "Deactivate" : "Activate",
      message: `${category.is_active ? "Deactivate" : "Activate"} "${category.name}" for future category setup.`,
      onConfirm: () => handleToggleDefaultActive(category),
      title: `${category.is_active ? "Deactivate" : "Activate"} default category?`,
    });
  };

  const updateSyncForm = (name, value) => {
    if (name === "scope" && value !== "single_user") {
      setSyncUserSearch("");
      setSyncUserOptions([]);
      setSyncUserSearchOpen(false);
      setSelectedSyncUser(null);
      setSyncForm((prev) => ({ ...prev, scope: value, user_id: "" }));
      return;
    }

    setSyncForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSyncUserSearchChange = (value) => {
    setSyncUserSearch(value);
    setSyncUserOptions([]);
    setSelectedSyncUser(null);
    setSyncForm((prev) => ({ ...prev, user_id: "" }));
    setSyncUserSearchOpen(Boolean(value.trim()));
  };

  const handleSelectSyncUser = (user) => {
    setSelectedSyncUser(user);
    setSyncUserSearch(user.email || user.name || String(user.id));
    setSyncForm((prev) => ({ ...prev, user_id: String(user.id) }));
    setSyncUserOptions([]);
    setSyncUserSearchOpen(false);
  };

  const clearSyncUser = () => {
    setSyncUserSearch("");
    setSyncUserOptions([]);
    setSyncUserSearchOpen(false);
    setSelectedSyncUser(null);
    setSyncForm((prev) => ({ ...prev, user_id: "" }));
  };

  const handleRunSync = () => {
    if (syncForm.scope === "single_user" && !syncForm.user_id.trim()) {
      showToast.warning("Select a user before running a single user sync.");
      return;
    }

    const payload = {
      scope: syncForm.scope,
    };
    if (syncForm.scope === "single_user") payload.user_id = syncForm.user_id.trim();
    if (syncForm.default_category_id) payload.default_category_id = syncForm.default_category_id;

    showConfirm({
      confirmButtonColor: "#d97706",
      confirmText: "Run Sync",
      message:
        syncForm.scope === "all_users"
          ? "This will add available default categories to all active users where needed."
          : `This will add available default categories to ${
              selectedSyncUser?.email || selectedSyncUser?.name || syncForm.user_id
            }.`,
      onConfirm: async () => {
        try {
          setMutationAction("sync");
          const result = await adminCategoryService.syncDefaultCategories(payload);
          setSyncResult(result);
          showToast.success("Default categories synced successfully.");
        } catch (error) {
          showToast.error(parseError(error, "Failed to sync default categories."));
        } finally {
          setMutationAction("");
        }
      },
      title: "Confirm default category sync",
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminPageHeader
        eyebrow="Category Operations"
        subtitle="Manage default category options, inspect user-owned categories, and sync available categories when needed."
        title="Category Management"
        actions={
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">
              Template warning
            </p>
            <p className="mt-2 max-w-md text-sm font-bold text-slate-200">
              Default categories control what new users receive and what admins can sync later.
            </p>
          </div>
        }
      />

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <AdminMetricCard
          accent="blue"
          icon="category"
          label="Default Templates"
          sublabel="Total available templates"
          value={defaultState.data ? formatAdminNumber(defaultStats.total) : "..."}
        />
        <AdminMetricCard
          accent="emerald"
          icon="toggle_on"
          label="Active Defaults"
          sublabel="Total active templates"
          value={defaultState.data ? formatAdminNumber(defaultStats.active) : "..."}
        />
        <AdminMetricCard
          accent="red"
          icon="trending_down"
          label="Expense Types"
          sublabel="Total expense templates"
          value={defaultState.data ? formatAdminNumber(defaultStats.expense) : "..."}
        />
        <AdminMetricCard
          accent="amber"
          icon="trending_up"
          label="Income Types"
          sublabel="Total income templates"
          value={defaultState.data ? formatAdminNumber(defaultStats.income) : "..."}
        />
      </section>

      <div className="flex flex-wrap gap-2">
        {categoryTabs.map((tab) => (
          <button
            className={[
              "rounded-full px-4 py-2 text-sm font-black transition-all border",
              activeTab === tab.id
                ? "bg-blue-500/15 text-blue-400 border-blue-500/20 shadow-[inset_0_0_12px_rgba(59,130,246,0.1)]"
                : "border-transparent bg-white/[0.06] text-slate-300 hover:bg-white/[0.1] hover:text-white",
            ].join(" ")}
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "defaults" ? (
        <div className="space-y-5">
          <AdminPanel className="p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
              <AdminTextInput
                label="Search"
                onChange={(event) => updateDefaultFilter("search", event.target.value)}
                placeholder="Food, salary..."
                value={defaultCategoryFilters.search}
              />
              <AdminSelect
                label="Type"
                onChange={(event) => updateDefaultFilter("type", event.target.value)}
                value={defaultCategoryFilters.type}
              >
                <option value="">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </AdminSelect>
              <AdminSelect
                label="Active"
                onChange={(event) => updateDefaultFilter("is_active", event.target.value)}
                value={defaultCategoryFilters.is_active}
              >
                <option value="">All states</option>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </AdminSelect>
              <button
                className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400"
                onClick={fetchDefaults}
                type="button"
              >
                Refresh
              </button>
              <button
                className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-emerald-400/15 px-5 text-sm font-black text-emerald-100 ring-1 ring-emerald-300/20 transition-colors hover:bg-emerald-400/25"
                onClick={openCreateDefault}
                type="button"
              >
                Create Default
              </button>
            </div>
          </AdminPanel>

          <AdminPanel className="overflow-hidden">
            {defaultState.loading || defaultState.error || defaultCategories.length === 0 ? (
              <div className="p-6">
                <AdminNotice
                  error={defaultState.error}
                  loading={defaultState.loading}
                  message="No default categories found for the current filters."
                />
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[980px] text-left">
                    <thead className="border-b border-white/10 bg-white/[0.035] text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                      <tr>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Color</th>
                        <th className="px-6 py-4">Order</th>
                        <th className="px-6 py-4">Active</th>
                        <th className="px-6 py-4">Updated</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {defaultCategories.map((category) => (
                        <tr className="transition-colors hover:bg-white/[0.04]" key={category.id}>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
                                style={{ backgroundColor: category.color || "#3b82f6" }}
                              >
                                <span className="material-symbols-outlined text-[21px]">
                                  {category.icon || "category"}
                                </span>
                              </div>
                              <div>
                                <p className="font-black text-white">{category.name}</p>
                                <p className="mt-1 text-xs text-slate-400">{category.icon}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <AdminStatusBadge value={category.type}>
                              {category.type}
                            </AdminStatusBadge>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <ColorSwatch color={category.color} />
                              <span className="text-xs font-bold text-slate-300">
                                {category.color || "N/A"}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-black text-slate-200">
                            {category.sort_order ?? 0}
                          </td>
                          <td className="px-6 py-4">
                            <AdminStatusBadge value={category.is_active}>
                              {category.is_active ? "active" : "inactive"}
                            </AdminStatusBadge>
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-slate-300">
                            {formatAdminDateTime(category.updated_at)}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end">
                              <AdminActionMenu
                                actions={[
                                  {
                                    icon: "edit",
                                    label: "Edit",
                                    onClick: () => openEditDefault(category),
                                  },
                                  {
                                    disabled: Boolean(mutationAction),
                                    icon: category.is_active ? "toggle_off" : "toggle_on",
                                    label: category.is_active ? "Deactivate" : "Activate",
                                    onClick: () => confirmToggleDefaultActive(category),
                                    variant: category.is_active ? "warning" : "success",
                                  },
                                ]}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <AdminPagination
                  limit={defaultMeta.limit}
                  offset={defaultMeta.offset}
                  onPageChange={(offset) =>
                    setDefaultCategoryFilters((prev) => ({ ...prev, offset }))
                  }
                  total={defaultMeta.total}
                  totalPages={defaultMeta.total_pages}
                />
              </>
            )}
          </AdminPanel>
        </div>
      ) : null}

      {activeTab === "userCategories" ? (
        <div className="space-y-5">
          <AdminPanel className="p-6 relative z-20">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
              <AdminUserSearch
                key="user-category-user-filter"
                label="User"
                name="user_category_user_filter"
                onChange={(event) => updateUserFilter("user_id", event.target.value)}
                value={userFilters.user_id}
              />
              <AdminTextInput
                label="Search"
                onChange={(event) => updateUserFilter("search", event.target.value)}
                placeholder="Category name"
                value={userFilters.search}
              />
              <AdminSelect
                label="Type"
                onChange={(event) => updateUserFilter("type", event.target.value)}
                value={userFilters.type}
              >
                <option value="">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </AdminSelect>
              <AdminSelect
                label="Active"
                onChange={(event) => updateUserFilter("is_active", event.target.value)}
                value={userFilters.is_active}
              >
                <option value="">All states</option>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </AdminSelect>
              <button
                className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400"
                onClick={fetchUserCategories}
                type="button"
              >
                Refresh
              </button>
            </div>
          </AdminPanel>

          <AdminPanel className="overflow-hidden">
            {(userState.loading && userCategories.length === 0) ||
            userState.error ||
            userCategories.length === 0 ? (
              <div className="p-6">
                <AdminNotice
                  error={userState.error}
                  loading={userState.loading}
                  message="No user categories found for the current filters."
                />
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1040px] text-left">
                    <thead className="border-b border-white/10 bg-white/[0.035] text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                      <tr>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Owner</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Active</th>
                        <th className="px-6 py-4">Created</th>
                        <th className="px-6 py-4">Updated</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {userCategories.map((category) => (
                        <tr className="transition-colors hover:bg-white/[0.04]" key={category.id}>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
                                style={{ backgroundColor: category.color || "#3b82f6" }}
                              >
                                <span className="material-symbols-outlined text-[21px]">
                                  {category.icon || "category"}
                                </span>
                              </div>
                              <div>
                                <p className="font-black text-white">{category.name}</p>
                                <p className="mt-1 text-xs text-slate-400">{category.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-black text-white">
                              {category.user_name || "Unnamed"}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {category.user_email || "No email"}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">{category.user_id}</p>
                          </td>
                          <td className="px-6 py-4">
                            <AdminStatusBadge value={category.type}>
                              {category.type}
                            </AdminStatusBadge>
                          </td>
                          <td className="px-6 py-4">
                            <AdminStatusBadge value={category.is_active}>
                              {category.is_active ? "active" : "inactive"}
                            </AdminStatusBadge>
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-slate-300">
                            {formatAdminDateTime(category.created_at)}
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-slate-300">
                            {formatAdminDateTime(category.updated_at)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <AdminPagination
                  limit={userMeta.limit}
                  offset={userMeta.offset}
                  onPageChange={(offset) => setUserFilters((prev) => ({ ...prev, offset }))}
                  total={userMeta.total}
                  totalPages={userMeta.total_pages}
                />
              </>
            )}
          </AdminPanel>
        </div>
      ) : null}

      {activeTab === "sync" ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <AdminPanel className="p-6 xl:col-span-7">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-amber-200">
              Controlled workflow
            </p>
            <h2 className="mt-2 text-2xl font-black text-white">Sync Default Categories</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Add active default categories to selected users while keeping their existing category
              setup intact. This action requires confirmation before submitting.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              <AdminSelect
                label="Scope"
                onChange={(event) => updateSyncForm("scope", event.target.value)}
                value={syncForm.scope}
              >
                <option value="all_users">All active users</option>
                <option value="single_user">Single user</option>
              </AdminSelect>
              <div
                className="relative flex flex-col space-y-1.5"
                ref={syncUserSearchRef}
              >
                <span className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  User
                </span>
                <div className="relative">
                  <input
                    autoComplete="off"
                    className="h-[46px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 pr-10 text-sm font-bold text-white outline-none transition-colors placeholder:text-slate-600 focus:border-amber-300/60 disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={syncForm.scope !== "single_user"}
                    name="sync_default_user_search"
                    onChange={(event) => handleSyncUserSearchChange(event.target.value)}
                    onFocus={() => {
                      if (syncUserSearch.trim()) setSyncUserSearchOpen(true);
                    }}
                    placeholder="Search by name or email"
                    value={syncUserSearch}
                  />
                  {syncUserSearch ? (
                    <button
                      aria-label="Clear selected sync user"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-white"
                      onClick={clearSyncUser}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  ) : (
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                      <span className="material-symbols-outlined text-[18px]">search</span>
                    </span>
                  )}
                </div>

                {syncUserSearchOpen &&
                (syncUserSearchLoading ||
                  syncUserOptions.length > 0 ||
                  debouncedSyncUserSearch.trim()) ? (
                  <div className="absolute left-0 top-[calc(100%+0.5rem)] z-[80] w-full rounded-2xl border border-white/10 bg-[#111827] p-2 shadow-2xl shadow-slate-950/50 ring-1 ring-white/5">
                    {syncUserSearchLoading ? (
                      <div className="p-3 text-center text-xs text-slate-400">Searching...</div>
                    ) : syncUserOptions.length > 0 ? (
                      <div className="app-scrollbar max-h-60 space-y-1 overflow-y-auto">
                        {syncUserOptions.map((user) => (
                          <button
                            className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                            key={user.id}
                            onClick={() => handleSelectSyncUser(user)}
                            type="button"
                          >
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-bold text-white">
                                {user.name || "Unnamed"}
                              </span>
                              <span className="mt-1 block truncate text-[11px] text-slate-400">
                                {user.email || user.id}
                              </span>
                            </span>
                            <AdminStatusBadge value={user.status}>
                              {user.status}
                            </AdminStatusBadge>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-3 text-center text-xs text-slate-400">
                        No users found
                      </div>
                    )}
                  </div>
                ) : null}

                {selectedSyncUser ? (
                  <p className="px-1 text-[11px] font-semibold text-emerald-300">
                    Selected: {selectedSyncUser.name || "Unnamed"} ({selectedSyncUser.email})
                  </p>
                ) : null}
              </div>
              <AdminSelect
                label="Default Category"
                onChange={(event) => updateSyncForm("default_category_id", event.target.value)}
                value={syncForm.default_category_id}
              >
                <option value="">All active defaults</option>
                {defaultCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </AdminSelect>
              <button
                className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-amber-400/15 px-5 text-sm font-black text-amber-100 ring-1 ring-amber-300/20 transition-colors hover:bg-amber-400/25 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={mutationAction === "sync"}
                onClick={handleRunSync}
                type="button"
              >
                {mutationAction === "sync" ? "Syncing..." : "Run Sync"}
              </button>
            </div>
          </AdminPanel>
          <AdminPanel className="p-6 xl:col-span-5">
            <p className="text-sm font-black text-white">Latest Sync Result</p>
            <div className="mt-5 grid grid-cols-1 gap-3">
              <AdminMetricCard
                accent="blue"
                icon="groups"
                label="Processed Users"
                value={formatAdminNumber(syncResult?.processed_users)}
              />
              <AdminMetricCard
                accent="emerald"
                icon="add_circle"
                label="Created"
                value={formatAdminNumber(syncResult?.created_count)}
              />
              <AdminMetricCard
                accent="amber"
                icon="skip_next"
                label="Skipped"
                value={formatAdminNumber(syncResult?.skipped_count)}
              />
            </div>
          </AdminPanel>
        </div>
      ) : null}

      {defaultDrawerMode ? (
        <AdminDrawer
          eyebrow={defaultDrawerMode === "edit" ? "Default Category" : "New Template"}
          onClose={closeDefaultDrawer}
          title={defaultDrawerMode === "edit" ? selectedDefault?.name : "Create Default Category"}
          widthClass="max-w-lg"
        >
          {defaultDrawerMode === "edit" ? (
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-3xl text-white shadow-lg"
                  style={{ backgroundColor: selectedDefault?.color || "#3b82f6" }}
                >
                  <span className="material-symbols-outlined text-[30px]">
                    {selectedDefault?.icon || "category"}
                  </span>
                </div>
                <div>
                  <AdminStatusBadge value={selectedDefault?.type}>
                    {selectedDefault?.type}
                  </AdminStatusBadge>
                  <p className="mt-3 text-sm font-bold text-slate-300">
                    Sort order {selectedDefault?.sort_order ?? 0}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
          <DefaultCategoryForm
            category={selectedDefault || {}}
            key={selectedDefault?.id || "create-default-category"}
            loading={mutationAction}
            mode={defaultDrawerMode}
            onSave={handleSaveDefault}
            onToggleActive={() => selectedDefault && confirmToggleDefaultActive(selectedDefault)}
          />
        </AdminDrawer>
      ) : null}
    </div>
  );
};

export default AdminCategories;
