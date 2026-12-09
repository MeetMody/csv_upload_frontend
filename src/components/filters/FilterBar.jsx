import { Filter, Plus, RotateCcw } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ActiveFilterChips } from './ActiveFilterChips';
import { FilterRow } from './FilterRow';

export function FilterBar({
  columns,
  filters,
  activeFilters,
  matchMode,
  onMatchModeChange,
  onAddFilter,
  onUpdateFilter,
  onToggleFilter,
  onRemoveFilter,
  onClearFilters,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Filter className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-slate-900">Dynamic Filters</h2>
              {activeFilters.length > 0 && (
                <Badge variant="indigo">{activeFilters.length} applied</Badge>
              )}
            </div>
            <p className="text-xs text-slate-500">
              Combine multiple column conditions to refine table results
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {filters.length > 1 && (
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => onMatchModeChange('AND')}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  matchMode === 'AND'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Match ALL (AND)
              </button>
              <button
                type="button"
                onClick={() => onMatchModeChange('OR')}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  matchMode === 'OR'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Match ANY (OR)
              </button>
            </div>
          )}

          {filters.length > 0 && (
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              <RotateCcw className="h-3.5 w-3.5" />
              Clear All
            </Button>
          )}

          <Button
            variant="secondary"
            size="sm"
            onClick={() => onAddFilter()}
            disabled={!columns.length}
          >
            <Plus className="h-4 w-4 text-indigo-600" />
            Add Filter
          </Button>
        </div>
      </div>

      {filters.length > 0 ? (
        <div className="mt-3 space-y-2">
          {filters.map((filter, idx) => (
            <FilterRow
              key={filter.id}
              filter={filter}
              index={idx}
              matchMode={matchMode}
              columns={columns}
              onUpdate={onUpdateFilter}
              onToggle={onToggleFilter}
              onRemove={onRemoveFilter}
            />
          ))}

          <ActiveFilterChips
            activeFilters={activeFilters}
            columns={columns}
            matchMode={matchMode}
            onRemove={onRemoveFilter}
          />
        </div>
      ) : (
        <div className="mt-3 flex items-center justify-between rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs text-slate-500">
          <span>No column filters active. Click &ldquo;Add Filter&rdquo; or any column filter icon to narrow down rows.</span>
        </div>
      )}
    </section>
  );
}
