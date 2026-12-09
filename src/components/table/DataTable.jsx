import { ArrowDown, ArrowUp, ArrowUpDown, Filter, SearchX } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';
import { formatCellValue } from '../../utils/formatters';
import { Pagination } from './Pagination';
import { TableToolbar } from './TableToolbar';

const TYPE_BADGE_VARIANT = {
  string: 'slate',
  number: 'sky',
  date: 'amber',
  boolean: 'emerald',
};

export function DataTable({
  columns,
  visibleColumnKeys,
  onToggleColumn,
  onShowAllColumns,
  rows,
  pagination,
  loading,
  exporting,
  search,
  onSearchChange,
  sortBy,
  sortOrder,
  onSort,
  onPageChange,
  limit,
  onLimitChange,
  onExportCsv,
  onQuickFilterColumn,
  onResetAll,
}) {
  const visibleCols = columns.filter((c) => visibleColumnKeys.includes(c.key));

  const renderSortIcon = (key) => {
    if (sortBy !== key) return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />;
    return sortOrder === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-indigo-600" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-indigo-600" />
    );
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <TableToolbar
        search={search}
        onSearchChange={onSearchChange}
        columns={columns}
        visibleColumns={visibleColumnKeys}
        onToggleColumn={onToggleColumn}
        onShowAllColumns={onShowAllColumns}
        filteredCount={pagination.filteredCount}
        totalCount={pagination.totalCount}
        loading={loading}
        exporting={exporting}
        onExportCsv={onExportCsv}
      />

      {!loading && rows.length === 0 ? (
        <div className="p-6">
          <EmptyState
            icon={SearchX}
            title="No matching rows found"
            description="Try adjusting your active column filters, switching AND/OR match mode, or clearing the search box."
            action={
              onResetAll && (
                <Button variant="secondary" size="sm" onClick={onResetAll}>
                  Reset Filters &amp; Search
                </Button>
              )
            }
          />
        </div>
      ) : (
        <div className="csv-scrollbar max-h-[62vh] overflow-auto">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="sticky top-0 z-20 bg-slate-50 shadow-[0_1px_0_0_rgba(226,232,240,1)]">
              <tr>
                <th className="sticky left-0 z-30 w-14 border-r border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-500">
                  #
                </th>
                {visibleCols.map((col) => (
                  <th
                    key={col.key}
                    className="whitespace-nowrap border-r border-slate-200/80 px-3 py-2.5 text-xs font-semibold text-slate-700 last:border-r-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSort(col.key)}
                        className="flex items-center gap-1.5 hover:text-indigo-600"
                        title={`Sort by ${col.label}`}
                      >
                        <span>{col.label}</span>
                        {renderSortIcon(col.key)}
                      </button>

                      <div className="flex items-center gap-1">
                        <Badge
                          variant={TYPE_BADGE_VARIANT[col.type] || 'slate'}
                          className="px-1.5 py-0 text-[10px] uppercase"
                        >
                          {col.type}
                        </Badge>
                        <button
                          type="button"
                          onClick={() => onQuickFilterColumn(col.key)}
                          title={`Add filter on ${col.label}`}
                          className="rounded p-1 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <Filter className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 bg-white">
              {rows.map((row) => (
                <tr
                  key={row._id || row.rowIndex}
                  className="transition-colors hover:bg-indigo-50/30"
                >
                  <td className="sticky left-0 z-10 border-r border-slate-100 bg-slate-50/90 px-3 py-2 font-mono text-xs text-slate-500">
                    {row.rowIndex + 1}
                  </td>
                  {visibleCols.map((col) => {
                    const rawVal = row.data?.[col.key];
                    const formatted = formatCellValue(rawVal, col.type);

                    return (
                      <td
                        key={col.key}
                        className="max-w-[260px] truncate whitespace-nowrap border-r border-slate-100 px-3 py-2 text-slate-700 last:border-r-0"
                        title={formatted ?? ''}
                      >
                        {formatted === null ? (
                          <span className="text-xs italic text-slate-300">—</span>
                        ) : col.type === 'boolean' ? (
                          <Badge variant={rawVal ? 'emerald' : 'slate'}>
                            {formatted}
                          </Badge>
                        ) : (
                          <span className={col.type === 'number' ? 'font-mono text-xs' : ''}>
                            {formatted}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        pagination={pagination}
        limit={limit}
        onPageChange={onPageChange}
        onLimitChange={onLimitChange}
      />
    </section>
  );
}
