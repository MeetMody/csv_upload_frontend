import { useRef, useState } from 'react';
import { FileUp, UploadCloud, X } from 'lucide-react';
import { Button } from '../common/Button';
import { formatFileSize } from '../../utils/formatters';

const MAX_MB = Number(import.meta.env.VITE_MAX_FILE_SIZE_MB || 10);

export function CsvUploadDropzone({ onUpload, uploading, uploadProgress, onClose, compact = false }) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [datasetName, setDatasetName] = useState('');
  const [localError, setLocalError] = useState('');

  const validateAndSelect = (file) => {
    setLocalError('');
    if (!file) return;

    const isCsv = file.name.toLowerCase().endsWith('.csv') || file.type.includes('csv');
    if (!isCsv) {
      setLocalError('Only .csv files are supported.');
      return;
    }

    if (file.size > MAX_MB * 1024 * 1024) {
      setLocalError(`File exceeds ${MAX_MB} MB limit (${formatFileSize(file.size)}).`);
      return;
    }

    setSelectedFile(file);
    setDatasetName(file.name.replace(/\.csv$/i, ''));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (uploading) return;
    const file = e.dataTransfer?.files?.[0];
    validateAndSelect(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile || uploading) return;
    setLocalError('');
    try {
      await onUpload(selectedFile, datasetName.trim());
      setSelectedFile(null);
      setDatasetName('');
      if (onClose) onClose();
    } catch (err) {
      setLocalError(err.message || 'Upload failed.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Upload CSV File</h3>
          <p className="text-xs text-slate-500">
            Supports UTF-8 CSV files up to {MAX_MB} MB with automatic column type detection.
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close upload panel"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div
        onDragEnter={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 transition-colors ${
          compact ? 'py-7' : 'py-11'
        } ${
          dragActive
            ? 'border-indigo-500 bg-indigo-50/70'
            : 'border-slate-300 bg-slate-50/60 hover:border-indigo-400 hover:bg-slate-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => validateAndSelect(e.target.files?.[0])}
        />

        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <UploadCloud className="h-6 w-6" />
        </div>

        {selectedFile ? (
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-900">{selectedFile.name}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              {formatFileSize(selectedFile.size)} &middot; Click to choose another file
            </p>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-sm font-medium text-slate-700">
              <span className="font-semibold text-indigo-600">Click to browse</span> or drag &amp; drop a CSV file
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Headers in row 1, comma-separated values
            </p>
          </div>
        )}
      </div>

      {selectedFile && (
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Dataset Name
            </label>
            <input
              type="text"
              value={datasetName}
              onChange={(e) => setDatasetName(e.target.value)}
              placeholder="e.g. Retail Shampoo Audit 2024"
              maxLength={200}
              disabled={uploading}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <Button type="submit" variant="primary" disabled={uploading}>
            <FileUp className="h-4 w-4" />
            {uploading ? `Uploading ${uploadProgress}%` : 'Import & View Table'}
          </Button>
        </div>
      )}

      {uploading && (
        <div className="mt-3">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-200"
              style={{ width: `${Math.max(uploadProgress, 8)}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Parsing CSV &amp; indexing rows in MongoDB...
          </p>
        </div>
      )}

      {localError && (
        <p className="mt-3 text-xs font-medium text-rose-600">{localError}</p>
      )}
    </form>
  );
}
