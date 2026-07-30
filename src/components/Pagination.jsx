import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { cn } from '../utils/cn';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso-700/15 text-espresso-500 transition hover:border-espresso-700/40 disabled:opacity-30"
      >
        <FaChevronLeft size={12} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition',
            p === page
              ? 'bg-espresso-700 text-cream shadow-card'
              : 'text-espresso-500 hover:bg-espresso-700/5'
          )}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso-700/15 text-espresso-500 transition hover:border-espresso-700/40 disabled:opacity-30"
      >
        <FaChevronRight size={12} />
      </button>
    </nav>
  );
}
