import { useEffect, useRef, useState } from 'react';
import { Columns3, Download, Search, X } from 'lucide-react';
import { Button } from '../common/Button';
import { Spinner } from '../common/Spinner';
import { formatNumber } from '../../utils/formatters';

export function TableToolbar({
  search,
  onSearchChange,
  columns,
  visibleColumns,
  onToggleColumn,
  onShowAllColumns,
  filteredCount,
  totalCount,
  loading,
  exporting,
  onExportCsv,
}) {
  const [colMenuOpen, setColMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setColMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
      {/* Global Quick Search */}
      <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Quick search across columns..."
          className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
        {search && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Right controls: Match count, Column visibility, Export */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          {loading && <Spinner size="sm" />}
          <span>
            Showing{' '}
            <strong className="font-semibold text-slate-900">
              {formatNumber(filteredCount)}
            </strong>{' '}
            of{' '}
            <strong className="font-semibold text-slate-900">
              {formatNumber(totalCount)}
            </strong>{' '}
            rows
          </span>
        </div>

        {/* Column Visibility Dropdown */}
        <div className="relative" ref={menuRef}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setColMenuOpen((prev) => !prev)}
          >
            <Columns3 className="h-4 w-4 text-slate-500" />
            Columns ({visibleColumns.length}/{columns.length})
          </Button>

          {colMenuOpen && (
            <div className="absolute right-0 z-30 mt-1.5 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              <div className="mb-1.5 flex items-center justify-between border-b border-slate-100 px-2 pb-1.5">
                <span className="text-xs font-semibold text-slate-700">
                  Visible Columns
                </span>
                <button
                  type="button"
                  onClick={onShowAllColumns}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
                >
                  Show all
                </button>
              </div>
              <div className="max-h-64 space-y-0.5 overflow-y-auto">
                {columns.map((col) => {
                  const checked = visibleColumns.includes(col.key);
                  return (
                    <label
                      key={col.key}
                      className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-xs text-slate-700 hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={checked && visibleColumns.length === 1}
                        onChange={() => onToggleColumn(col.key)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="truncate">{col.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={onExportCsv}
          disabled={exporting || filteredCount === 0}
        >
          <Download className="h-4 w-4 text-slate-500" />
          {exporting ? 'Exporting...' : 'Export CSV'}
        </Button>
      </div>
    </div>
  );
}
