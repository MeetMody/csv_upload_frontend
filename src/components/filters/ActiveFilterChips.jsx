import { X } from 'lucide-react';
import { getOperatorMeta } from '../../constants/filterConfig';

export function ActiveFilterChips({ activeFilters, columns, matchMode, onRemove }) {
  if (!activeFilters.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 pt-2">
      <span className="text-xs font-medium text-slate-500">
        Active ({matchMode}):
      </span>

      {activeFilters.map((filter) => {
        const col = columns.find((c) => c.key === filter.column);
        const opMeta = getOperatorMeta(col?.type || 'string', filter.operator);

        let valueLabel = '';
        if (!opMeta?.unary) {
          valueLabel = opMeta?.range
            ? `${filter.value} – ${filter.secondValue}`
            : `"${filter.value}"`;
        }

        return (
          <span
            key={filter.id}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-800"
          >
            <span className="font-semibold">{col?.label || filter.column}</span>
            <span className="text-indigo-500">{opMeta?.label}</span>
            {valueLabel && <span>{valueLabel}</span>}
            <button
              type="button"
              onClick={() => onRemove(filter.id)}
              className="rounded-full p-0.5 text-indigo-500 hover:bg-indigo-200/70 hover:text-indigo-900"
              aria-label={`Remove filter on ${col?.label || filter.column}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        );
      })}
    </div>
  );
}
