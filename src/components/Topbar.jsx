import { LogOut, Menu, Moon, Search, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Topbar = ({ onMenuClick, search, onSearchChange, searchPlaceholder }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 dark:border-[#1f1f1f] dark:bg-[#000000]">
      <button
        onClick={onMenuClick}
        className="rounded-lg border border-slate-300 p-2 text-slate-600 lg:hidden dark:border-[#333333] dark:text-slate-200"
      >
        <Menu size={18} />
      </button>

      {onSearchChange && (
        <div className="relative hidden max-w-sm flex-1 sm:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder || "Search..."}
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-slate-900 outline-none focus:border-green-600 dark:border-[#333333] dark:bg-[#0a0a0a] dark:text-white"
          />
        </div>
      )}

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={toggleTheme}
          title="Toggle theme"
          className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:border-green-600 hover:text-green-700 dark:border-[#333333] dark:text-slate-200 dark:hover:border-green-500 dark:hover:text-green-400"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="hidden items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 sm:flex dark:border-[#333333]">
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">
            {user?.name}
          </span>
          {user && user.name.toLowerCase() !== user.role.toLowerCase() && (
            <span className="rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium uppercase text-green-700 dark:bg-[#12251a] dark:text-green-400">
              {user.role}
            </span>
          )}
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-[14px] font-medium text-white hover:bg-green-700"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;
