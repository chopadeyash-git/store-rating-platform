import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import Loading from "./Loading";

const DataTable = ({
  columns,
  data,
  loading,
  error,
  emptyMessage = "No records found.",
  sortBy,
  sortOrder,
  onSort,
}) => {
  const SortIcon = ({ field }) => {
    if (!onSort) return null;
    if (sortBy !== field) return <ChevronsUpDown size={14} className="text-slate-400" />;
    return sortOrder === "asc"
      ? <ChevronUp size={14} className="text-blue-600" />
      : <ChevronDown size={14} className="text-blue-600" />;
  };

  if (loading) return <Loading message="Loading data..." />;

  if (error) {
    return (
      <div className="text-center py-10 text-red-600 text-sm">
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable && onSort && onSort(col.key)}
                className={col.sortable && onSort ? "cursor-pointer select-none hover:bg-slate-100" : ""}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && <SortIcon field={col.key} />}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-10 text-slate-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={row.id || i} className="fade-in">
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row) : (row[col.key] ?? "—")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
