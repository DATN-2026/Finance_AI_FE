export const formatAdminDateTime = (value) => {
  if (!value) return "N/A";
  return new Date(value).toLocaleString("en-US", {
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatAdminNumber = (value) =>
  new Intl.NumberFormat("en-US").format(Number(value || 0));

export const formatAdminLatency = (value) => {
  if (value === null || value === undefined) return "0 ms";
  if (Number(value) >= 1000) return `${(Number(value) / 1000).toFixed(1)} s`;
  return `${Math.round(Number(value))} ms`;
};

const ADMIN_ERROR_TYPE_LABELS = {
  financial_scope_other_person: "Other Person's Financial Data",
  financial_scope_ambiguous: "Unclear Financial Data Owner",
  query_error: "Data Query Error",
  rejected_action: "Rejected Transaction",
  request_status: "Request Failed",
};

export const formatAdminErrorType = (value) =>
  ADMIN_ERROR_TYPE_LABELS[value] ||
  formatAdminCodeLabel(value || "Unknown Error");

export const formatAdminCodeLabel = (value) =>
  String(value || "")
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export const formatAdminErrorMessage = (errorType, message) =>
  errorType === "rejected_action" ? formatAdminCodeLabel(message) : message;

export const getAdminItems = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  return [];
};

export const getAdminMeta = (data, fallbackLimit = 10) =>
  data?.meta || {
    limit: fallbackLimit,
    offset: 0,
    total: getAdminItems(data).length,
    total_pages: 1,
  };
