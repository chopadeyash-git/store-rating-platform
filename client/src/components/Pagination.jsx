import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  const btnBase = "w-8 h-8 flex items-center justify-center rounded text-sm transition-colors";
  const activeBtn = "bg-blue-600 text-white font-semibold";
  const inactiveBtn = "text-slate-600 hover:bg-slate-100";
  const arrowBtn = "text-slate-500 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed";

  return (
    <div className="flex items-center justify-between mt-4">
      <p className="text-xs text-slate-500">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={`${btnBase} ${arrowBtn}`}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {start > 1 && (
          <>
            <button onClick={() => onPageChange(1)} className={`${btnBase} ${inactiveBtn}`}>1</button>
            {start > 2 && <span className="text-slate-400 text-sm px-1">…</span>}
          </>
        )}

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`${btnBase} ${p === page ? activeBtn : inactiveBtn}`}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        ))}

        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="text-slate-400 text-sm px-1">…</span>}
            <button onClick={() => onPageChange(totalPages)} className={`${btnBase} ${inactiveBtn}`}>{totalPages}</button>
          </>
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={`${btnBase} ${arrowBtn}`}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
