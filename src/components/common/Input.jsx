// File: src/components/common/Input.jsx
const Input = ({ className = "", icon, ...props }) => (
  <div className="relative w-full">
    {icon ? (
      <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
        {icon}
      </span>
    ) : null}
    <input
      className={[
        "w-full rounded-full border-0 bg-surface-container-low px-4 py-2.5 text-sm text-on-surface outline-none transition-all placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20",
        icon ? "pl-10" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  </div>
);

export default Input;
