import { X } from "lucide-react";

const Modal = ({ open, title, onClose, children, footer, width = "max-w-lg" }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 pt-16">
      <div
        className={`w-full ${width} rounded-xl border border-slate-200 bg-white dark:border-[#262626] dark:bg-[#0a0a0a]`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3 dark:border-[#262626]">
          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#1c1c1c] dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2 border-t border-slate-200 px-5 py-3 dark:border-[#262626]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
