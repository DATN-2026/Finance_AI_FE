import { Children, isValidElement, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SelectDropdown from "../common/SelectDropdown";

export const AdminPanel = ({ children, className = "" }) => (
  <section
    className={[
      "rounded-[1.75rem] border border-white/10 bg-white/[0.055] shadow-2xl shadow-slate-950/20 backdrop-blur-xl",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
  >
    {children}
  </section>
);

export const AdminPageHeader = ({ actions, eyebrow, subtitle, title }) => (
  <section className="relative z-30 overflow-visible rounded-[2rem] border border-white/10 bg-slate-950/50 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl lg:p-8">
    <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
      <div className="max-w-3xl">
        <p className="text-[10px] font-black uppercase tracking-[0.36em] text-blue-200">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-white md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">{subtitle}</p>
        ) : null}
      </div>
      {actions}
    </div>
  </section>
);

export const AdminSectionHeader = ({ action, eyebrow, title }) => (
  <div className="flex items-start justify-between gap-4">
    <div>
      {eyebrow ? (
        <p className="text-[10px] font-black uppercase tracking-[0.32em] text-blue-200/80">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-1 text-lg font-black tracking-tight text-white">{title}</h2>
    </div>
    {action}
  </div>
);

export const AdminMetricCard = ({ accent = "blue", icon, label, sublabel, value }) => {
  const accentClasses = {
    amber: "bg-amber-400/15 text-amber-200 ring-amber-300/20",
    blue: "bg-blue-400/15 text-blue-200 ring-blue-300/20",
    emerald: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/20",
    red: "bg-red-400/15 text-red-200 ring-red-300/20",
    slate: "bg-slate-400/15 text-slate-200 ring-slate-300/20",
  };

  return (
    <div className="group rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.065] h-full hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      <div className="flex h-full items-start justify-between gap-4">
        <div className="min-w-0 h-full flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{label}</p>
            <p className="mt-3 break-words text-2xl font-black tracking-tight text-white">
              {value}
            </p>
          </div>
          {sublabel ? <p className="mt-2 text-xs font-medium text-slate-400">{sublabel}</p> : null}
        </div>
        <div
          className={[
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1",
            accentClasses[accent] || accentClasses.blue,
          ].join(" ")}
        >
          <span className="material-symbols-outlined text-[22px]">{icon}</span>
        </div>
      </div>
    </div>
  );
};

export const AdminNotice = ({
  error,
  loading,
  message = "No data found for the selected filters.",
  minHeight = "min-h-[220px]",
}) => {
  if (loading) {
    return (
      <div className={`flex h-full ${minHeight} items-center justify-center`}>
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-bold text-slate-300">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-blue-400" />
          Loading
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={`flex h-full ${minHeight} items-center justify-center rounded-3xl border border-red-400/20 bg-red-500/10 p-6 text-center`}
      >
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-red-200">
            Request failed
          </p>
          <p className="mt-2 text-sm text-red-50">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex h-full ${minHeight} items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-6 text-center`}
    >
      <p className="text-sm font-semibold text-slate-400">{message}</p>
    </div>
  );
};

const statusClasses = {
  active: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/20",
  admin: "bg-blue-400/15 text-blue-200 ring-blue-300/20",
  error: "bg-red-400/15 text-red-200 ring-red-300/20",
  expense: "bg-red-400/15 text-red-200 ring-red-300/20",
  failed: "bg-red-400/15 text-red-200 ring-red-300/20",
  false: "bg-slate-400/15 text-slate-200 ring-slate-300/20",
  inactive: "bg-slate-400/15 text-slate-200 ring-slate-300/20",
  income: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/20",
  partial: "bg-amber-400/15 text-amber-200 ring-amber-300/20",
  success: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/20",
  true: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/20",
  user: "bg-slate-400/15 text-slate-200 ring-slate-300/20",
};

export const AdminStatusBadge = ({ children, value }) => {
  const key = String(value ?? children ?? "").toLowerCase();
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.14em] ring-1",
        statusClasses[key] || "bg-blue-400/15 text-blue-200 ring-blue-300/20",
      ].join(" ")}
    >
      {children ?? value}
    </span>
  );
};

export const AdminPagination = ({ limit, offset, onPageChange, total, totalPages }) => {
  const currentPage = Math.floor((offset || 0) / (limit || 10)) + 1;

  if (!totalPages || totalPages <= 1) return null;

  const generatePaginationNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [1];

    for (
      let page = Math.max(2, currentPage - delta);
      page <= Math.min(totalPages - 1, currentPage + delta);
      page += 1
    ) {
      range.push(page);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push("...");
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...");
    }

    rangeWithDots.push(totalPages);
    return rangeWithDots;
  };

  const goToPage = (page) => {
    onPageChange((page - 1) * limit);
  };

  return (
    <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
      <span>
        Showing {Math.min(offset + 1, total)}-{Math.min(offset + limit, total)} of {total}
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white disabled:pointer-events-none disabled:opacity-40"
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
          type="button"
        >
          <span className="material-symbols-outlined text-sm">chevron_left</span>
        </button>

        {generatePaginationNumbers().map((item, index) =>
          item === "..." ? (
            <span className="px-1 text-xs font-black text-slate-500" key={`dots-${index}`}>
              ...
            </span>
          ) : (
            <button
              className={[
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-black transition-colors",
                currentPage === item
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                  : "text-slate-400 hover:bg-white/[0.06] hover:text-white",
              ].join(" ")}
              key={`page-${item}`}
              onClick={() => goToPage(item)}
              type="button"
            >
              {item}
            </button>
          ),
        )}

        <button
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white disabled:pointer-events-none disabled:opacity-40"
          disabled={currentPage >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
          type="button"
        >
          <span className="material-symbols-outlined text-sm">chevron_right</span>
        </button>
      </div>
    </div>
  );
};

export const AdminTextInput = ({ label, ...props }) => (
  <label className="space-y-1.5 flex flex-col">
    <span className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
      {label}
    </span>
    <input
      className="w-full h-[46px] rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-sm font-bold text-white outline-none transition-colors placeholder:text-slate-600 focus:border-blue-300/60"
      {...props}
    />
  </label>
);

const toAdminDateValue = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const parseAdminDateValue = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
  if (!match) return null;

  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
};

const formatAdminDateDisplay = (value) => {
  const date = parseAdminDateValue(value);
  if (!date) return "";

  return `${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(
    2,
    "0",
  )}/${date.getFullYear()}`;
};

export const AdminDateInput = ({ disabled, label, name, onChange, value = "", ...props }) => {
  const wrapperRef = useRef(null);
  const selectedDate = parseAdminDateValue(value);
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(selectedDate || new Date());

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleMouseDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const emitChange = (nextValue) => {
    onChange?.({ target: { name, value: nextValue } });
  };

  const toggleCalendar = () => {
    if (disabled) return;

    if (isOpen) {
      setIsOpen(false);
      return;
    }

    setViewDate(selectedDate || new Date());
    setIsOpen(true);
  };

  const selectDate = (date) => {
    emitChange(toAdminDateValue(date));
    setIsOpen(false);
  };

  const shiftMonth = (direction) => {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + direction, 1));
  };

  const monthStart = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
  const gridStart = new Date(monthStart);
  gridStart.setDate(monthStart.getDate() - monthStart.getDay());

  const days = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    return date;
  });

  const selectedValue = selectedDate ? toAdminDateValue(selectedDate) : "";
  const todayValue = toAdminDateValue(new Date());

  return (
    <label className="space-y-1.5 flex flex-col" ref={wrapperRef}>
      <span className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
        {label}
      </span>
      <div className="relative">
        <input
          className="h-[46px] w-full cursor-pointer rounded-2xl border border-white/10 bg-slate-950/70 px-4 pr-12 text-sm font-bold text-white outline-none transition-colors placeholder:text-slate-600 focus:border-blue-300/60 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={disabled}
          name={name}
          onClick={toggleCalendar}
          readOnly
          value={formatAdminDateDisplay(value)}
          {...props}
        />
        <button
          aria-label={`Open ${label} date picker`}
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-blue-100 transition-colors hover:bg-white/[0.1] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          disabled={disabled}
          onClick={toggleCalendar}
          type="button"
        >
          <span className="material-symbols-outlined text-[19px]">calendar_month</span>
        </button>

        {isOpen ? (
          <div className="absolute left-0 top-[calc(100%+0.5rem)] z-[70] w-full rounded-2xl border border-white/10 bg-[#111827] p-3 shadow-2xl shadow-slate-950/50 ring-1 ring-white/5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <button
                className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                onClick={() => shiftMonth(-1)}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              <span className="text-xs font-black text-white">
                {monthStart.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </span>
              <button
                className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                onClick={() => shiftMonth(1)}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black text-slate-400">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1">
              {days.map((date) => {
                const dateValue = toAdminDateValue(date);
                const isSelected = dateValue === selectedValue;
                const isToday = dateValue === todayValue;
                const isMuted = date.getMonth() !== viewDate.getMonth();

                return (
                  <button
                    className={[
                      "flex h-7 items-center justify-center rounded-lg text-xs font-bold transition-colors",
                      isSelected
                        ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                        : "text-slate-100 hover:bg-white/[0.08]",
                      isToday && !isSelected ? "ring-1 ring-blue-300/50" : "",
                      isMuted ? "text-slate-500" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    key={dateValue}
                    onClick={() => selectDate(date)}
                    type="button"
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </label>
  );
};

export const AdminSelect = ({ children, label, name, onChange, value, ...props }) => {
  const options = Children.toArray(children)
    .filter(isValidElement)
    .map((child) => ({
      disabled: child.props.disabled,
      label: child.props.children,
      value: child.props.value ?? "",
    }));

  const handleChange = (nextValue) => {
    onChange?.({ target: { name, value: nextValue } });
  };

  return (
    <label className="space-y-1.5 flex flex-col">
      <span className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
        {label}
      </span>
      <SelectDropdown
        className="h-[46px] rounded-2xl border-white/10 bg-slate-950/70 px-4 text-sm font-bold text-white hover:border-blue-300/50 hover:bg-slate-950/80 focus:ring-blue-300/15"
        disabledOptionClassName="cursor-not-allowed !rounded-xl text-slate-500"
        menuClassName="z-[120] rounded-2xl border border-white/10 bg-[#111827] !p-1.5 shadow-2xl shadow-slate-950/50 ring-1 ring-white/5"
        menuPortal
        name={name || label}
        onChange={handleChange}
        optionClassName="!rounded-xl text-slate-200 hover:bg-white/[0.06] hover:text-white"
        options={options}
        placeholder={label}
        selectedOptionClassName="!rounded-xl bg-blue-500/20 font-black text-blue-100 shadow-[inset_0_0_0_1px_rgba(147,197,253,0.18)]"
        useDefaultMenuStyles={false}
        useDefaultButtonStyles={false}
        value={value}
        {...props}
      />
    </label>
  );
};

export const AdminDrawer = ({ children, onClose, title, eyebrow, widthClass = "max-w-xl" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsVisible(true);
    });

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    window.setTimeout(onClose, 180);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  });

  const drawer = (
    <div
      className={[
        "fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-sm transition-opacity duration-200",
        isVisible ? "opacity-100" : "opacity-0",
      ].join(" ")}
      onMouseDown={handleClose}
      role="presentation"
    >
      <aside
        className={[
          "fixed inset-y-0 right-0 flex h-dvh w-full flex-col overflow-hidden border-l border-white/15 bg-[#0b1224] shadow-2xl shadow-slate-950/50 ring-1 ring-white/5 transition-transform duration-300 ease-out will-change-transform",
          isVisible ? "translate-x-0" : "translate-x-full",
          widthClass,
        ].join(" ")}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="shrink-0 border-b border-white/10 bg-[#0b1224]/95 px-7 py-6 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              {eyebrow ? (
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-blue-200">
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h2 className="mt-2 break-words text-2xl font-black text-white">{title}</h2>
              ) : null}
            </div>
            <button
              className="rounded-full border border-white/10 px-3 py-2 text-sm font-bold text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              onClick={handleClose}
              type="button"
            >
              Close
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-7 pb-12 pt-1 app-scrollbar">
          {children}
        </div>
      </aside>
    </div>
  );

  return createPortal(drawer, document.body);
};

export const AdminActionMenu = ({ actions = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleMouseDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!actions.length) return null;

  return (
    <div className="relative inline-flex" ref={wrapperRef}>
      <button
        className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-white"
        onClick={() => setIsOpen((prev) => !prev)}
        type="button"
      >
        <span className="material-symbols-outlined text-[20px]">more_vert</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-[calc(100%+0.25rem)] z-[60] min-w-[160px] animate-[adminMenuIn_150ms_ease-out] rounded-xl border border-white/10 bg-[#111827] p-1.5 shadow-2xl shadow-slate-950/50 ring-1 ring-white/5">
          {actions.map((action) => (
            <button
              className={[
                "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-bold transition-colors disabled:pointer-events-none disabled:opacity-40",
                action.variant === "danger"
                  ? "text-red-300 hover:bg-red-400/10"
                  : action.variant === "success"
                    ? "text-emerald-300 hover:bg-emerald-400/10"
                    : action.variant === "warning"
                      ? "text-amber-300 hover:bg-amber-400/10"
                      : "text-slate-200 hover:bg-white/[0.06]",
              ].join(" ")}
              disabled={action.disabled}
              key={action.label}
              onClick={() => {
                setIsOpen(false);
                action.onClick?.();
              }}
              type="button"
            >
              {action.icon && (
                <span className="material-symbols-outlined text-[16px]">{action.icon}</span>
              )}
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
