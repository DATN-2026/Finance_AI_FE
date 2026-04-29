import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";

/**
 * Custom Confirmation Dialog
 * @param {Object} options
 * @param {string} options.title
 * @param {string} options.message
 * @param {Function} options.onConfirm
 * @param {Function} [options.onCancel]
 * @param {string} [options.confirmText='Confirm']
 * @param {string} [options.cancelText='Cancel']
 * @param {string} [options.confirmButtonColor='#e86d28']
 */
export const showConfirm = ({
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmButtonColor = "#e86d28",
}) => {
  confirmAlert({
    customUI: ({ onClose }) => {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            onClick={onClose}
          ></div>

          {/* Modal */}
          <div className="relative mx-4 w-full max-w-md animate-in zoom-in-95 rounded-[1.5rem] border border-outline-variant/10 bg-surface-container-lowest p-8 shadow-ambient duration-200 dark:border-white/5 dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {/* Icon - Alert style */}
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-red-100/50 dark:bg-red-500/10">
              <svg
                className="h-7 w-7 text-red-600 dark:text-red-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>

            {/* Title */}
            <h2 className="mb-2 text-center text-xl font-bold tracking-tight text-on-surface">
              {title}
            </h2>

            {/* Message */}
            <p className="mb-8 whitespace-pre-line text-center text-sm leading-relaxed text-on-surface-variant">
              {message}
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  onCancel?.();
                  onClose();
                }}
                className="flex-1 rounded-xl border border-outline-variant/20 bg-surface-container-low py-3 text-sm font-semibold text-on-surface-variant transition-colors hover:bg-surface-container-high"
              >
                {cancelText}
              </button>
              <button
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                style={{ backgroundColor: confirmButtonColor }}
                className="flex-1 rounded-xl py-3 text-sm font-bold text-white shadow-lg transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                {confirmText}
              </button>
            </div>
          </div>
        </div>
      );
    },
    closeOnEscape: true,
    closeOnClickOutside: true,
  });
};

/**
 * Specialized Delete Confirmation
 */
export const showDeleteConfirm = ({
  title = "Confirm Delete",
  message,
  onConfirm,
  onCancel,
  itemName,
}) => {
  showConfirm({
    title,
    message: itemName
      ? `Are you sure you want to delete "${itemName}"?\n\nThis action cannot be undone.`
      : message,
    onConfirm,
    onCancel,
    confirmText: "Delete",
    cancelText: "Cancel",
    confirmButtonColor: "#dc2626", // red-600
  });
};
