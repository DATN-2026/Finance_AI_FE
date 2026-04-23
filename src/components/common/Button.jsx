// File: src/components/common/Button.jsx
const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary: "signature-gradient text-white shadow-lg shadow-primary/20 hover:opacity-90",
  secondary: "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest",
  ghost: "bg-transparent text-on-surface-variant hover:bg-surface-container-low",
  outline:
    "border border-outline-variant/40 bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
  icon: "h-10 w-10",
};

const Button = ({
  children,
  className = "",
  disabled = false,
  size = "md",
  type = "button",
  variant = "primary",
  ...props
}) => (
  <button
    className={[baseClasses, variants[variant], sizes[size], className].filter(Boolean).join(" ")}
    disabled={disabled}
    type={type}
    {...props}
  >
    {children}
  </button>
);

export default Button;
