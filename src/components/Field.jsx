export const Input = ({ label, className = "", ...props }) => (
  <label className="block">
    {label && (
      <span className="mb-1 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </span>
    )}
    <input
      className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-green-600 dark:border-[#333333] dark:bg-[#111111] dark:text-white ${className}`}
      {...props}
    />
  </label>
);

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

export const Select = ({ label, children, className = "", style, ...props }) => (
  <label className="block">
    {label && (
      <span className="mb-1 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </span>
    )}
    <select
      className={`w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-8 text-slate-900 outline-none focus:border-green-600 dark:border-[#333333] dark:bg-[#111111] dark:text-white ${className}`}
      style={{
        backgroundImage: chevron,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 11px center",
        backgroundSize: "14px",
        ...style,
      }}
      {...props}
    >
      {children}
    </select>
  </label>
);

export const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-xl border border-slate-200 bg-white dark:border-[#262626] dark:bg-[#0a0a0a] ${className}`}
  >
    {children}
  </div>
);

export const Badge = ({ children, tone = "green" }) => {
  const tones = {
    green:
      "bg-green-50 text-green-700 border-green-200 dark:bg-[#12251a] dark:text-green-400 dark:border-[#1c3a26]",
    red: "bg-red-50 text-red-600 border-red-200 dark:bg-[#251212] dark:text-red-400 dark:border-[#3a1c1c]",
    gray: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-[#161616] dark:text-slate-300 dark:border-[#2a2a2a]",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[12px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
};
