import { useEffect, useRef, useState } from "react";
import adminUserService from "../../services/adminUserService";
import useDebouncedValue from "../../hooks/useDebouncedValue";
import { getAdminItems } from "../../utils/admin";

export const AdminUserSearch = ({ label = "User", name, value, onChange, disabled, placeholder = "Search user..." }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef(null);

  const debouncedSearch = useDebouncedValue(searchTerm, 300);

  useEffect(() => {
    if (!value) {
      setSearchTerm("");
    }
  }, [value]);

  useEffect(() => {
    let active = true;

    const fetchUsers = async () => {
      if (!isOpen || !debouncedSearch) {
        if (active) setOptions([]);
        return;
      }
      
      setLoading(true);
      try {
        const response = await adminUserService.getUsers({
          search: debouncedSearch,
          limit: 5,
        });
        
        if (active) {
          const list = getAdminItems(response);
          setOptions(Array.isArray(list) ? list : []);
        }
      } catch {
        if (active) setOptions([]);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchUsers();

    return () => {
      active = false;
    };
  }, [debouncedSearch, isOpen]);

  useEffect(() => {
    const handleMouseDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleMouseDown);
    }
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [isOpen]);

  const handleSelect = (user) => {
    setSearchTerm(user.email || user.name || user.id);
    onChange?.({ target: { name, value: user.id } });
    setIsOpen(false);
  };

  const handleClear = () => {
    setSearchTerm("");
    onChange?.({ target: { name, value: "" } });
    setIsOpen(false);
  };

  return (
    <label className="space-y-1.5 flex flex-col relative" ref={wrapperRef}>
      <span className="px-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
        {label}
      </span>
      <div className="relative">
        <input
          autoComplete="off"
          className="h-[46px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 pr-10 text-sm font-bold text-white outline-none transition-colors placeholder:text-slate-600 focus:border-blue-300/60 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={disabled}
          name={name}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!isOpen) setIsOpen(true);
            if (e.target.value === "") {
              onChange?.({ target: { name, value: "" } });
            }
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          value={searchTerm || (value && !searchTerm ? value : "")} 
        />
        {value || searchTerm ? (
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            onClick={handleClear}
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        ) : (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[18px] text-slate-500 pointer-events-none">
            search
          </span>
        )}
      </div>

      {isOpen && (loading || options.length > 0 || debouncedSearch) && (
        <div className="absolute left-0 top-[calc(100%+0.5rem)] z-[70] w-full rounded-2xl border border-white/10 bg-[#111827] p-2 shadow-2xl shadow-slate-950/50 ring-1 ring-white/5">
          {loading ? (
            <div className="p-3 text-center text-xs text-slate-400">Searching...</div>
          ) : options.length > 0 ? (
            <ul className="max-h-60 overflow-y-auto admin-scrollbar space-y-1">
              {options.map((user) => (
                <li key={user.id}>
                  <button
                    className="w-full rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/[0.06] flex flex-col items-start"
                    onClick={() => handleSelect(user)}
                    type="button"
                  >
                    <span className="text-sm font-bold text-white">{user.name || "Unnamed"}</span>
                    <span className="text-[10px] text-slate-400 mt-1">{user.email || user.id}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : debouncedSearch ? (
            <div className="p-3 text-center text-xs text-slate-400">No users found</div>
          ) : null}
        </div>
      )}
    </label>
  );
};
