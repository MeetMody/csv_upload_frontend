import { FileSpreadsheet, Trash2 } from 'lucide-react';
import { Spinner } from '../common/Spinner';
import { formatFileSize, formatNumber, formatRelativeDate } from '../../utils/formatters';

export function Sidebar({
  datasets,
  activeDatasetId,
  loading,
  deletingId,
  onSelectDataset,
  onDeleteDataset,
}) {
  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Uploaded Datasets ({datasets.length})
        </h2>
        {loading && <Spinner size="sm" />}
      </div>

      <div className="max-h-60 overflow-y-auto p-2 lg:max-h-[calc(100vh-8rem)]">
        {datasets.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-slate-400">
            No CSV files uploaded yet. Upload one to start exploring.
          </p>
        ) : (
          <ul className="space-y-1">
            {datasets.map((ds) => {
              const isActive = ds._id === activeDatasetId;
              const isDeleting = deletingId === ds._id;

              return (
                <li key={ds._id}>
                  <div
                    className={`group flex items-start justify-between gap-2 rounded-lg border p-2.5 transition-colors ${
                      isActive
                        ? 'border-indigo-200 bg-indigo-50/70 text-indigo-950'
                        : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectDataset(ds._id)}
                      className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                    >
                      <FileSpreadsheet
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isActive ? 'text-indigo-600' : 'text-slate-400'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{ds.name}</p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {formatNumber(ds.rowCount)} rows &middot; {formatFileSize(ds.fileSize)}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {formatRelativeDate(ds.createdAt)}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => onDeleteDataset(ds._id)}
                      title="Delete dataset"
                      className="rounded-md p-1 text-slate-400 opacity-70 transition hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100 disabled:opacity-40"
                    >
                      {isDeleting ? <Spinner size="sm" /> : <Trash2 className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
