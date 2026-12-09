import { Database, FileSpreadsheet, Upload } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { formatNumber } from '../../utils/formatters';

export function Header({ activeDataset, onOpenUpload }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
            <FileSpreadsheet className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              CSV Data Explorer
            </h1>
            <p className="hidden text-xs text-slate-500 sm:block">
              Upload CSV datasets &amp; refine results with multi-column dynamic filters
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {activeDataset && (
            <div className="hidden items-center gap-2 md:flex">
              <Badge variant="indigo">
                <Database className="h-3 w-3" />
                {activeDataset.name}
              </Badge>
              <Badge variant="slate">
                {formatNumber(activeDataset.rowCount)} rows &middot; {activeDataset.columns.length} cols
              </Badge>
            </div>
          )}

          <Button variant="primary" size="sm" onClick={onOpenUpload}>
            <Upload className="h-4 w-4" />
            Upload CSV
          </Button>
        </div>
      </div>
    </header>
  );
}
