import { GraduationCap, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

const Sidebar = ({ groups, open, onClose }) => {
  const { user } = useAuth();
  const { settings } = useData();

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 dark:border-[#1f1f1f] dark:bg-[#050505] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-[#1f1f1f]">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white">
              <GraduationCap size={18} />
            </span>
            <span className="text-[15px] font-semibold text-slate-900 dark:text-white">
              SmartAttend
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 lg:hidden dark:text-slate-300"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {groups.map((group) => (
            <div key={group.label} className="mb-4">
              <p className="mb-2 px-2 text-[12px] font-semibold uppercase tracking-wide text-slate-400">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] font-medium transition-colors ${
                        isActive
                          ? "bg-green-600 text-white"
                          : "text-slate-600 hover:bg-green-50 hover:text-green-700 dark:text-slate-300 dark:hover:bg-[#141414] dark:hover:text-green-400"
                      }`
                    }
                  >
                    <item.icon size={17} />
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 px-5 py-3 dark:border-[#1f1f1f]">
          <p className="text-[12px] text-slate-400">{settings.instituteName}</p>
          <p className="text-[12px] text-slate-400">
            {user?.role === "admin"
              ? "Administrator"
              : user?.role === "teacher"
                ? "Faculty"
                : "Student"}
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
