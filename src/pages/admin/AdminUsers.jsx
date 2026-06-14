import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AdminActionMenu,
  AdminDateInput,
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
import useDebouncedValue from "../../hooks/useDebouncedValue";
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
  limit: 10,
  offset: 0,
  role: "",
  search: "",
  sort_by: "-created_at",
  status: "",
};

const getDefaultDateRange = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const format = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate(),
    ).padStart(2, "0")}`;

  return { end_date: format(end), start_date: format(start) };
};

const createUserFormState = (user) => ({
  email: user.email || "",
  name: user.name || "",
  password: "",
  role: user.role || "user",
  status: user.status || "active",
});

const UserMutationPanel = ({ loadingAction, onDeactivate, onSave, user }) => {
  const [form, setForm] = useState(() => createUserFormState(user));

  const updateForm = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    const payload = {
      email: form.email.trim(),
      name: form.name.trim(),
      role: form.role,
      status: form.status,
    };

    if (form.password.trim()) {
      payload.password = form.password;
    }

    onSave(payload);
  };

  const isSaving = loadingAction === "save";
  const isDeleting = loadingAction === "delete";

  return (
    <AdminPanel className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black text-white">Edit User</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            Update account details, access level, and account availability.
          </p>
        </div>
        <AdminStatusBadge value={form.status}>{form.status}</AdminStatusBadge>
      </div>

      <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" onSubmit={submitForm}>
        <AdminTextInput
          label="Name"
          onChange={(event) => updateForm("name", event.target.value)}
          value={form.name}
        />
        <AdminTextInput
          label="Email"
          onChange={(event) => updateForm("email", event.target.value)}
          type="email"
          value={form.email}
        />
        <AdminTextInput
          label="Password"
          onChange={(event) => updateForm("password", event.target.value)}
          placeholder="Leave blank to keep current"
          type="password"
          value={form.password}
        />
        <AdminSelect
          label="Role"
          onChange={(event) => updateForm("role", event.target.value)}
          value={form.role}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </AdminSelect>
        <AdminSelect
          label="Status"
          onChange={(event) => updateForm("status", event.target.value)}
          value={form.status}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </AdminSelect>

        <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row">
          <button
            className="h-[46px] flex-1 rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={Boolean(loadingAction)}
            type="submit"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            className="h-[46px] flex-1 rounded-2xl bg-red-400/15 px-5 text-sm font-black text-red-100 ring-1 ring-red-300/20 transition-all hover:bg-red-400/20 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={Boolean(loadingAction) || user.status === "inactive"}
            onClick={onDeactivate}
            type="button"
          >
            {isDeleting ? "Deactivating..." : "Deactivate"}
          </button>
        </div>
      </form>
    </AdminPanel>
  );
};

const AdminUsers = () => {
  const [filters, setFilters] = useState(defaultFilters);
  const [usersState, setUsersState] = useState({ data: null, error: "", loading: true });
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [detailRange, setDetailRange] = useState(getDefaultDateRange);
  const [detailState, setDetailState] = useState({ data: null, error: "", loading: false });
  const [mutationAction, setMutationAction] = useState("");

  const users = getAdminItems(usersState.data);
  const meta = getAdminMeta(usersState.data, filters.limit);
  const debouncedSearch = useDebouncedValue(filters.search);

  const queryParams = useMemo(() => {
    const params = { limit: filters.limit, offset: filters.offset, sort_by: filters.sort_by };
    if (debouncedSearch) params.search = debouncedSearch;
    if (filters.role) params.role = filters.role;
    if (filters.status) params.status = filters.status;
    return params;
  }, [
    debouncedSearch,
    filters.limit,
    filters.offset,
    filters.role,
    filters.sort_by,
    filters.status,
  ]);

  const fetchUsers = useCallback(async () => {
    setUsersState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminUserService.getUsers(queryParams);
      setUsersState({ data, error: "", loading: false });
    } catch (error) {
      setUsersState({
        data: null,
        error: parseError(error, "Failed to load users."),
        loading: false,
      });
    }
  }, [queryParams]);

  useEffect(() => {
    const timer = window.setTimeout(fetchUsers, 0);
    return () => window.clearTimeout(timer);
  }, [fetchUsers]);

  const fetchUserDetail = useCallback(async () => {
    if (!selectedUserId) return;
    setDetailState((prev) => ({ ...prev, error: "", loading: true }));
    try {
      const data = await adminUserService.getUserById(selectedUserId, detailRange);
      setDetailState({ data, error: "", loading: false });
    } catch (error) {
      setDetailState({
        data: null,
        error: parseError(error, "Failed to load user detail."),
        loading: false,
      });
    }
  }, [detailRange, selectedUserId]);

  useEffect(() => {
    const timer = window.setTimeout(fetchUserDetail, 0);
    return () => window.clearTimeout(timer);
  }, [fetchUserDetail]);

  const stats = useMemo(() => {
    // Attempt to read global stats from API response if backend provides them
    const apiStats = usersState.data?.stats;
    if (apiStats) {
      return {
        active: apiStats.total_active || 0,
        admins: apiStats.total_admins || 0,
        inactive: apiStats.total_inactive || 0,
        total: apiStats.total_users || 0,
      };
    }

    // Fallback: Use meta.total for the main count, and calculate others from current page if API stats are missing
    const active = users.filter((user) => user.status === "active").length;
    const admins = users.filter((user) => user.role === "admin").length;
    return {
      active,
      admins,
      inactive: users.length - active,
      total: meta?.total || users.length,
    };
  }, [users, usersState.data, meta?.total]);

  const selectedUser = detailState.data;
  const usage = selectedUser?.usage || {};

  const updateFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value, offset: 0 }));
    setSelectedIds([]);
  };

  const toggleSelection = (userId) => {
    setSelectedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  };

  const toggleAllVisible = () => {
    const visibleIds = users.map((user) => user.id);
    const allSelected = visibleIds.every((id) => selectedIds.includes(id));
    setSelectedIds(allSelected ? [] : visibleIds);
  };

  const closeUserDrawer = useCallback(() => {
    setSelectedUserId("");
  }, []);

  const refreshUsersAfterMutation = async () => {
    setSelectedIds([]);
    await fetchUsers();
    if (selectedUserId) {
      await fetchUserDetail();
    }
  };

  const handleUpdateUser = async (
    userId,
    payload,
    successMessage = "User updated successfully.",
  ) => {
    try {
      setMutationAction("save");
      await adminUserService.updateUser(userId, payload);
      showToast.success(successMessage);
      await refreshUsersAfterMutation();
    } catch (error) {
      showToast.error(parseError(error, "Failed to update user."));
    } finally {
      setMutationAction("");
    }
  };

  const handleDeactivateUser = (user) => {
    showConfirm({
      confirmButtonColor: "#dc2626",
      confirmText: "Deactivate",
      message: `Deactivate "${user.email}" and prevent the account from using the app until it is reactivated.`,
      onConfirm: async () => {
        try {
          setMutationAction("delete");
          await adminUserService.deleteUser(user.id);
          showToast.success("User deactivated successfully.");
          await refreshUsersAfterMutation();
        } catch (error) {
          showToast.error(parseError(error, "Failed to deactivate user."));
        } finally {
          setMutationAction("");
        }
      },
      title: "Deactivate user?",
    });
  };

  const handleBulkStatus = (status) => {
    if (selectedIds.length === 0) {
      showToast.warning("Select at least one user first.");
      return;
    }

    showConfirm({
      confirmButtonColor: status === "active" ? "#10b981" : "#dc2626",
      confirmText: status === "active" ? "Activate" : "Deactivate",
      message: `Apply status "${status}" to ${selectedIds.length} selected user(s).`,
      onConfirm: async () => {
        try {
          setMutationAction(`bulk-${status}`);
          const result = await adminUserService.bulkStatus({ status, user_ids: selectedIds });
          showToast.success(
            `${formatAdminNumber(result?.updated_count ?? selectedIds.length)} user(s) updated.`,
          );
          await refreshUsersAfterMutation();
        } catch (error) {
          showToast.error(parseError(error, "Failed to update selected users."));
        } finally {
          setMutationAction("");
        }
      },
      title: "Confirm bulk status update",
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <AdminPageHeader
        eyebrow="Identity Control"
        subtitle="Search users, review role and status, inspect usage, and apply controlled account changes."
        title="User Management"
        actions={
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">
              Mutation status
            </p>
            <p className="mt-2 text-sm font-bold text-emerald-200">
              Account changes require confirmation before they are applied.
            </p>
          </div>
        }
      />

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <AdminMetricCard
          accent="blue"
          icon="groups"
          label="Total Users"
          sublabel="All registered accounts"
          value={usersState.data ? formatAdminNumber(stats.total) : "..."}
        />
        <AdminMetricCard
          accent="emerald"
          icon="verified_user"
          label="Active"
          sublabel="Total active accounts"
          value={usersState.data ? formatAdminNumber(stats.active) : "..."}
        />
        <AdminMetricCard
          accent="slate"
          icon="person_off"
          label="Inactive"
          sublabel="Total inactive accounts"
          value={usersState.data ? formatAdminNumber(stats.inactive) : "..."}
        />
        <AdminMetricCard
          accent="amber"
          icon="admin_panel_settings"
          label="Admins"
          sublabel="Total admin accounts"
          value={usersState.data ? formatAdminNumber(stats.admins) : "..."}
        />
      </section>

      <AdminPanel className="p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          <AdminTextInput
            label="Search"
            onChange={(event) => updateFilter("search", event.target.value)}
            placeholder="Name or email"
            value={filters.search}
          />
          <AdminSelect
            label="Role"
            onChange={(event) => updateFilter("role", event.target.value)}
            value={filters.role}
          >
            <option value="">All roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </AdminSelect>
          <AdminSelect
            label="Status"
            onChange={(event) => updateFilter("status", event.target.value)}
            value={filters.status}
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </AdminSelect>
          <AdminSelect
            label="Sort"
            onChange={(event) => updateFilter("sort_by", event.target.value)}
            value={filters.sort_by}
          >
            <option value="-created_at">Newest</option>
            <option value="created_at">Oldest</option>
            <option value="name">Name A-Z</option>
            <option value="-name">Name Z-A</option>
            <option value="email">Email A-Z</option>
            <option value="-email">Email Z-A</option>
          </AdminSelect>
          <button
            className="self-end h-[46px] flex items-center justify-center rounded-2xl bg-blue-500 px-5 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-400"
            onClick={fetchUsers}
            type="button"
          >
            Refresh
          </button>
        </div>
      </AdminPanel>

      {selectedIds.length > 0 ? (
        <div className="flex flex-col gap-3 rounded-[1.5rem] border border-amber-300/20 bg-amber-400/10 p-4 text-amber-50 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-bold">
            {selectedIds.length} users selected for bulk status update.
          </p>
          <div className="flex gap-2">
            <button
              className="rounded-full bg-emerald-400/20 px-4 py-2 text-xs font-black text-emerald-100 ring-1 ring-emerald-300/20 transition-colors hover:bg-emerald-400/30 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={Boolean(mutationAction)}
              onClick={() => handleBulkStatus("active")}
              type="button"
            >
              {mutationAction === "bulk-active" ? "Activating..." : "Activate"}
            </button>
            <button
              className="rounded-full bg-red-400/20 px-4 py-2 text-xs font-black text-red-100 ring-1 ring-red-300/20 transition-colors hover:bg-red-400/30 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={Boolean(mutationAction)}
              onClick={() => handleBulkStatus("inactive")}
              type="button"
            >
              {mutationAction === "bulk-inactive" ? "Deactivating..." : "Deactivate"}
            </button>
          </div>
        </div>
      ) : null}

      <AdminPanel className="overflow-hidden">
        {usersState.loading || usersState.error || users.length === 0 ? (
          <div className="p-6">
            <AdminNotice
              error={usersState.error}
              loading={usersState.loading}
              message="No users found for the current filters."
            />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-left">
                <thead className="border-b border-white/10 bg-white/[0.035] text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                  <tr>
                    <th className="px-6 py-4">
                      <input
                        checked={users.every((user) => selectedIds.includes(user.id))}
                        className="h-4 w-4 rounded border-white/20 bg-slate-950"
                        onChange={toggleAllVisible}
                        type="checkbox"
                      />
                    </th>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Created</th>
                    <th className="px-6 py-4">Updated</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {users.map((user) => (
                    <tr className="transition-colors hover:bg-white/[0.04]" key={user.id}>
                      <td className="px-6 py-4">
                        <input
                          checked={selectedIds.includes(user.id)}
                          className="h-4 w-4 rounded border-white/20 bg-slate-950"
                          onChange={() => toggleSelection(user.id)}
                          type="checkbox"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-400/15 text-sm font-black text-blue-100 ring-1 ring-blue-300/20">
                            {(user.name || user.email || "U").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-black text-white">{user.name || "Unnamed user"}</p>
                            <p className="mt-1 text-xs text-slate-400">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <AdminStatusBadge value={user.role}>{user.role}</AdminStatusBadge>
                      </td>
                      <td className="px-6 py-4">
                        <AdminStatusBadge value={user.status}>{user.status}</AdminStatusBadge>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-300">
                        {formatAdminDateTime(user.created_at)}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-300">
                        {formatAdminDateTime(user.updated_at)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end">
                          <AdminActionMenu
                            actions={[
                              {
                                icon: "visibility",
                                label: "Inspect",
                                onClick: () => setSelectedUserId(user.id),
                              },
                              {
                                disabled: Boolean(mutationAction),
                                icon: user.status === "active" ? "person_off" : "person",
                                label: user.status === "active" ? "Deactivate" : "Activate",
                                onClick: () =>
                                  user.status === "active"
                                    ? handleDeactivateUser(user)
                                    : handleUpdateUser(
                                        user.id,
                                        { status: "active" },
                                        "User activated.",
                                      ),
                                variant: user.status === "active" ? "danger" : "success",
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
              limit={meta.limit}
              offset={meta.offset}
              onPageChange={(offset) => setFilters((prev) => ({ ...prev, offset }))}
              total={meta.total}
              totalPages={meta.total_pages}
            />
          </>
        )}
      </AdminPanel>

      {selectedUserId ? (
        <AdminDrawer
          eyebrow="User Detail"
          onClose={closeUserDrawer}
          title={selectedUser?.name || selectedUser?.email || "Loading user"}
          widthClass="max-w-xl"
        >
          <div className="mt-6 grid grid-cols-2 gap-3">
            <AdminDateInput
              label="Start"
              name="start_date"
              onChange={(event) =>
                setDetailRange((prev) => ({ ...prev, start_date: event.target.value }))
              }
              value={detailRange.start_date}
            />
            <AdminDateInput
              label="End"
              name="end_date"
              onChange={(event) =>
                setDetailRange((prev) => ({ ...prev, end_date: event.target.value }))
              }
              value={detailRange.end_date}
            />
          </div>

          {detailState.loading || detailState.error || !selectedUser ? (
            <div className="mt-6">
              <AdminNotice
                error={detailState.error}
                loading={detailState.loading}
                message="No user detail loaded."
              />
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <AdminMetricCard
                  accent="blue"
                  icon="receipt_long"
                  label="Transactions"
                  value={formatAdminNumber(usage.total_transactions)}
                />
                <AdminMetricCard
                  accent="emerald"
                  icon="account_balance_wallet"
                  label="Budgets"
                  value={formatAdminNumber(usage.total_budgets)}
                />
                <AdminMetricCard
                  accent="amber"
                  icon="smart_toy"
                  label="AI Requests"
                  value={formatAdminNumber(usage.total_ai_requests)}
                />
              </div>

              <AdminPanel className="p-6">
                <p className="text-sm font-black text-white">Profile</p>
                <div className="mt-4 grid grid-cols-1 gap-3">
                  {["id", "email", "name", "role", "status"].map((field) => (
                    <div
                      className="rounded-2xl border border-white/10 bg-slate-950/45 p-4"
                      key={field}
                    >
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        {field}
                      </p>
                      <p className="mt-1 break-words text-sm font-bold text-slate-100">
                        {String(selectedUser[field] ?? "N/A")}
                      </p>
                    </div>
                  ))}
                </div>
              </AdminPanel>

              <UserMutationPanel
                key={selectedUser.id}
                loadingAction={mutationAction}
                onDeactivate={() => handleDeactivateUser(selectedUser)}
                onSave={(payload) => handleUpdateUser(selectedUser.id, payload)}
                user={selectedUser}
              />
            </div>
          )}
        </AdminDrawer>
      ) : null}
    </div>
  );
};

export default AdminUsers;
