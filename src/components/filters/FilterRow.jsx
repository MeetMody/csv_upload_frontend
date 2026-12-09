import { Trash2 } from 'lucide-react';
import { getOperatorMeta, getOperatorsForType } from '../../constants/filterConfig';

const TYPE_BADGE_LABELS = {
  string: 'ABC',
  number: '123',
  date: 'DATE',
  boolean: 'T/F',
};

export function FilterRow({
  filter,
  index,
  matchMode,
  columns,
  onUpdate,
  onToggle,
  onRemove,
}) {
  const selectedColumn = columns.find((c) => c.key === filter.column) || columns[0];
  const colType = selectedColumn?.type || 'string';
  const operators = getOperatorsForType(colType);
  const operatorMeta = getOperatorMeta(colType, filter.operator);

  const inputType =
    colType === 'number' ? 'number' : colType === 'date' ? 'date' : 'text';

  return (
    <div
      className={`flex flex-wrap items-center gap-2 rounded-xl border p-2.5 transition-colors ${
        filter.enabled
          ? 'border-slate-200 bg-slate-50/70'
          : 'border-slate-200/70 bg-slate-100/60 opacity-60'
      }`}
    >
      {/* Enable/Disable checkbox + logic connector */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={filter.enabled}
          onChange={() => onToggle(filter.id)}
          title={filter.enabled ? 'Disable filter' : 'Enable filter'}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        <span className="w-12 text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
          {index === 0 ? 'Where' : matchMode}
        </span>
      </div>

      {/* Column Selector */}
      <select
        value={filter.column}
        onChange={(e) => onUpdate(filter.id, { column: e.target.value })}
        aria-label="Filter column"
        className="min-w-[160px] flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:flex-none sm:w-52"
      >
        {columns.map((col) => (
          <option key={col.key} value={col.key}>
            {col.label} ({TYPE_BADGE_LABELS[col.type] || 'ABC'})
          </option>
        ))}
      </select>

      {/* Operator Selector */}
      <select
        value={filter.operator}
        onChange={(e) => onUpdate(filter.id, { operator: e.target.value })}
        aria-label="Filter operator"
        className="min-w-[150px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      >
        {operators.map((op) => (
          <option key={op.value} value={op.value}>
            {op.label}
          </option>
        ))}
      </select>

      {/* Dynamic Value Input(s) */}
      {!operatorMeta?.unary && (
        <div className="flex min-w-[180px] flex-1 items-center gap-2">
          <input
            type={inputType}
            step={colType === 'number' ? 'any' : undefined}
            value={filter.value ?? ''}
            onChange={(e) => onUpdate(filter.id, { value: e.target.value })}
            placeholder={
              operatorMeta?.range
                ? colType === 'date'
                  ? 'Start date'
                  : 'Min value'
                : 'Enter value...'
            }
            aria-label="Filter value"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />

          {operatorMeta?.range && (
            <>
              <span className="text-xs font-medium text-slate-400">to</span>
              <input
                type={inputType}
                step={colType === 'number' ? 'any' : undefined}
                value={filter.secondValue ?? ''}
                onChange={(e) => onUpdate(filter.id, { secondValue: e.target.value })}
                placeholder={colType === 'date' ? 'End date' : 'Max value'}
                aria-label="Filter second value"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </>
          )}
        </div>
      )}

      {/* Remove Filter Button */}
      <button
        type="button"
        onClick={() => onRemove(filter.id)}
        title="Remove filter"
        className="ml-auto rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
        aria-label="Remove filter"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
