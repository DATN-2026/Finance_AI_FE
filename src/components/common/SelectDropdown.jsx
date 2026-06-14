import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const SelectDropdown = ({
  className = "",
  disabled = false,
  disabledOptionClassName = "",
  menuClassName = "",
  menuPortal = false,
  name,
  onChange,
  optionClassName = "",
  options,
  placeholder = "Select",
  selectedOptionClassName = "",
  useDefaultMenuStyles = true,
  useDefaultButtonStyles = true,
  value,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const menuRef = useRef(null);
  const selectRef = useRef(null);
  const listboxId = `${name || "select"}-listbox`;
  const selectedOption = options.find((option) => String(option.value) === String(value));

  const updateMenuPosition = useCallback(() => {
    if (!menuPortal || !selectRef.current) return;

    const rect = selectRef.current.getBoundingClientRect();
    setMenuStyle({
      left: `${rect.left}px`,
      top: `${rect.bottom + 8}px`,
      width: `${rect.width}px`,
    });
  }, [menuPortal]);

  useEffect(() => {
    if (!isOpen) return undefined;

    updateMenuPosition();

    if (!menuPortal) return undefined;

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isOpen, menuPortal, updateMenuPosition]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      const isInsideTrigger = selectRef.current?.contains(event.target);
      const isInsideMenu = menuRef.current?.contains(event.target);

      if (!isInsideTrigger && !isInsideMenu) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (option) => {
    if (option.disabled) return;

    onChange(option.value);
    setIsOpen(false);
  };

  const menu = isOpen ? (
    <div
      className={[
        menuPortal ? "fixed z-[100]" : "absolute left-0 right-0 top-full z-30 mt-2",
        "overflow-hidden p-2",
        useDefaultMenuStyles
          ? "rounded-lg border border-outline-variant/50 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-surface-container-low"
          : "",
        menuClassName,
      ]
        .filter(Boolean)
        .join(" ")}
      id={listboxId}
      ref={menuRef}
      role="listbox"
      style={menuPortal ? menuStyle : undefined}
    >
      <div className="app-scrollbar max-h-64 overflow-y-auto">
        {options.map((option) => {
          const isSelected = String(option.value) === String(value);

          return (
            <button
              aria-selected={isSelected}
              className={[
                "flex w-full items-center justify-between gap-3 rounded-[1.35rem] px-3.5 py-2.5 text-left text-sm transition-colors",
                option.disabled
                  ? disabledOptionClassName || "cursor-not-allowed text-on-surface-variant/60"
                  : isSelected
                    ? selectedOptionClassName ||
                      "bg-primary/10 font-semibold text-primary dark:bg-primary/20 dark:text-inverse-primary"
                    : optionClassName ||
                      "text-on-surface hover:bg-surface-container-low dark:hover:bg-white/5",
              ]
                .filter(Boolean)
                .join(" ")}
              disabled={option.disabled}
              key={String(option.value)}
              onClick={() => handleSelect(option)}
              role="option"
              type="button"
            >
              <span className="truncate">{option.label}</span>
              {isSelected ? (
                <span className="material-symbols-outlined text-base">check</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  ) : null;

  return (
    <div ref={selectRef} className="relative">
      <button
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={[
          "flex w-full items-center justify-between text-left transition-all duration-200 focus:outline-none",
          useDefaultButtonStyles 
            ? "border text-on-surface shadow-sm hover:border-primary/50 hover:bg-white focus:ring-2 focus:ring-primary/15 dark:hover:bg-surface-container" 
            : "",
          isOpen && useDefaultButtonStyles ? "border-primary ring-2 ring-primary/15" : "",
          disabled ? "cursor-not-allowed opacity-60" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        disabled={disabled}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span className={selectedOption ? "truncate" : `truncate ${useDefaultButtonStyles ? 'text-on-surface-variant' : 'opacity-70'}`}>
          {selectedOption?.label || placeholder}
        </span>
        <span
          className={[
            "material-symbols-outlined text-base transition-transform duration-200",
            useDefaultButtonStyles ? "text-slate-400" : "opacity-60",
            isOpen ? (useDefaultButtonStyles ? "rotate-180 text-primary" : "rotate-180") : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          expand_more
        </span>
      </button>

      {menuPortal && menu ? createPortal(menu, document.body) : menu}
    </div>
  );
};

export default SelectDropdown;
