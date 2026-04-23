// File: src/components/layout/Navbar.jsx
import { Link } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";

const Navbar = ({ config, onMenuClick }) => (
  <header className="sticky top-0 z-30 flex items-center justify-between border-b border-outline-variant/10 bg-surface/70 px-4 py-4 shadow-sm shadow-primary/5 backdrop-blur-xl sm:px-8">
    <div className="flex items-center gap-4 grow max-w-xl">
      <button
        className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-low lg:hidden"
        onClick={onMenuClick}
        type="button"
      >
        <span className="material-symbols-outlined">menu</span>
      </button>
      {config.showSearch ? (
        <Input
          className="w-full"
          icon="search"
          placeholder={config.searchPlaceholder}
          type="text"
        />
      ) : (
        <div aria-hidden="true" className="w-full" />
      )}
    </div>

    <div className="ml-6 flex items-center gap-3 sm:gap-4">
      {config.actionLabel && config.actionTo ? (
        <Link className="hidden sm:block" to={config.actionTo}>
          <Button>{config.actionLabel}</Button>
        </Link>
      ) : null}
      <button
        className="relative p-2 text-on-surface-variant transition-colors hover:text-primary"
        type="button"
      >
        <span className="material-symbols-outlined">notifications</span>
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-error" />
      </button>
      <button className="p-2 text-on-surface-variant transition-colors hover:text-primary" type="button">
        <span className="material-symbols-outlined">help_outline</span>
      </button>
    </div>
  </header>
);

export default Navbar;
