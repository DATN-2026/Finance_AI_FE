// File: src/components/common/Card.jsx
const Card = ({ children, className = "" }) => (
  <div
    className={[
      "rounded-[1.5rem] border border-surface-container-high/60 bg-surface-container-lowest shadow-sm",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
  >
    {children}
  </div>
);

export default Card;
