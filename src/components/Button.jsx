const styles = {
  primary:
    "bg-green-600 text-white hover:bg-green-700 border border-green-600 hover:border-green-700",
  outline:
    "bg-white text-slate-700 border border-slate-300 hover:border-green-600 hover:text-green-700 dark:bg-transparent dark:text-slate-200 dark:border-[#333333] dark:hover:border-green-500 dark:hover:text-green-400",
  danger:
    "bg-red-600 text-white border border-red-600 hover:bg-red-700",
  subtle:
    "bg-green-50 text-green-700 border border-green-100 hover:bg-green-100 dark:bg-[#12251a] dark:text-green-400 dark:border-[#1c3a26]",
};

const Button = ({
  children,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) => (
  <button
    type={type}
    className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
