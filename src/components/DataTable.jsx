const DataTable = ({ columns, rows, empty = "No records found." }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[560px] border-collapse text-left">
      <thead>
        <tr className="border-b border-slate-200 dark:border-[#262626]">
          {columns.map((col) => (
            <th
              key={col.key}
              className="px-4 py-3 text-[13px] font-semibold text-slate-500 dark:text-slate-400"
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td
              colSpan={columns.length}
              className="px-4 py-8 text-center text-[14px] text-slate-400"
            >
              {empty}
            </td>
          </tr>
        ) : (
          rows.map((row, index) => (
            <tr
              key={row.id ?? index}
              className="border-b border-slate-100 last:border-0 dark:border-[#1a1a1a]"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="px-4 py-3 text-[14px] text-slate-700 dark:text-slate-200"
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default DataTable;
