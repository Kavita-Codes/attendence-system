const StatCard = ({ label, value, hint, icon: Icon, tone = "green", onClick, active }) => {
  const tones = {
    green: "bg-green-50 text-green-700 dark:bg-[#12251a] dark:text-green-400",
    red: "bg-red-50 text-red-600 dark:bg-[#251212] dark:text-red-400",
    gray: "bg-slate-100 text-slate-600 dark:bg-[#161616] dark:text-slate-300",
  };

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl border bg-white p-4 dark:bg-[#0a0a0a] ${
        active
          ? "border-green-600"
          : "border-slate-200 dark:border-[#262626]"
      } ${onClick ? "cursor-pointer hover:border-green-600" : ""}`}
    >
      {Icon && (
        <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon size={18} />
        </span>
      )}
      <div>
        <p className="text-[13px] text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-xl font-semibold text-slate-900 dark:text-white">{value}</p>
        {hint && <p className="text-[12px] text-slate-400">{hint}</p>}
      </div>
    </div>
  );
};

export default StatCard;
