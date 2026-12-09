import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../common/Button';
import { formatNumber } from '../../utils/formatters';

const PAGE_SIZES = [10, 25, 50, 100];

export function Pagination({ pagination, limit, onPageChange, onLimitChange }) {
  const { page, filteredCount, totalPages, hasNextPage, hasPrevPage } = pagination;
  const startRow = filteredCount === 0 ? 0 : (page - 1) * limit + 1;
  const endRow = Math.min(page * limit, filteredCount);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs text-slate-600">
      <div className="flex items-center gap-3">
        <span>
          Rows{' '}
          <strong className="text-slate-900">
            {formatNumber(startRow)}–{formatNumber(endRow)}
          </strong>{' '}
          of <strong className="text-slate-900">{formatNumber(filteredCount)}</strong>
        </span>

        <label className="flex items-center gap-1.5">
          <span>Per page:</span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center gap-2">
        <span>
          Page <strong className="text-slate-900">{page}</strong> of{' '}
          <strong className="text-slate-900">{totalPages}</strong>
        </span>

        <div className="flex items-center gap-1">
          <Button
            variant="secondary"
            size="xs"
            disabled={!hasPrevPage}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </Button>
          <Button
            variant="secondary"
            size="xs"
            disabled={!hasNextPage}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
