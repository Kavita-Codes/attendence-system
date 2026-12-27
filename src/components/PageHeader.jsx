const PageHeader = ({ title, subtitle, children }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h1>
      {subtitle && (
        <p className="text-[14px] text-slate-500 dark:text-slate-400">{subtitle}</p>
      )}
    </div>
    {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
  </div>
);

export default PageHeader;
