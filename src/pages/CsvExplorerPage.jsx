import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorBanner } from '../components/common/ErrorBanner';
import { Spinner } from '../components/common/Spinner';
import { FilterBar } from '../components/filters/FilterBar';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { DataTable } from '../components/table/DataTable';
import { CsvUploadDropzone } from '../components/upload/CsvUploadDropzone';
import { useDatasets } from '../hooks/useDatasets';
import { useFilters } from '../hooks/useFilters';
import { useTableQuery } from '../hooks/useTableQuery';

export function CsvExplorerPage() {
  const {
    datasets,
    activeDataset,
    activeDatasetId,
    setActiveDatasetId,
    loadingList,
    uploading,
    uploadProgress,
    deletingId,
    error: datasetError,
    clearError: clearDatasetError,
    handleUpload,
    handleDelete,
  } = useDatasets();

  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const columns = activeDataset?.columns || [];

  const [visibleColumnKeys, setVisibleColumnKeys] = useState([]);
  useEffect(() => {
    setVisibleColumnKeys(columns.map((c) => c.key));
  }, [activeDatasetId, columns.length]);

  const {
    filters,
    activeFilters,
    matchMode,
    setMatchMode,
    addFilter,
    updateFilter,
    toggleFilter,
    removeFilter,
    clearFilters,
  } = useFilters(columns);

  const {
    rows,
    pagination,
    loading: queryingRows,
    exporting,
    error: queryError,
    clearError: clearQueryError,
    search,
    setSearch,
    sortBy,
    sortOrder,
    handleSort,
    setPage,
    limit,
    setLimit,
    handleExport,
  } = useTableQuery({
    datasetId: activeDatasetId,
    activeFilters,
    matchMode,
  });

  const handleToggleColumn = (key) => {
    setVisibleColumnKeys((prev) => {
      if (prev.includes(key)) {
        return prev.length > 1 ? prev.filter((k) => k !== key) : prev;
      }
      return columns.map((c) => c.key).filter((k) => prev.includes(k) || k === key);
    });
  };

  const handleShowAllColumns = () => {
    setVisibleColumnKeys(columns.map((c) => c.key));
  };

  const handleResetAll = () => {
    clearFilters();
    setSearch('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header
        activeDataset={activeDataset}
        onOpenUpload={() => setShowUploadPanel((prev) => !prev)}
      />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col lg:flex-row">
        <Sidebar
          datasets={datasets}
          activeDatasetId={activeDatasetId}
          loading={loadingList}
          deletingId={deletingId}
          onSelectDataset={(id) => {
            setActiveDatasetId(id);
            setShowUploadPanel(false);
          }}
          onDeleteDataset={handleDelete}
        />

        <main className="min-w-0 flex-1 space-y-4 p-4 sm:p-6">
          <ErrorBanner message={datasetError} onDismiss={clearDatasetError} />
          <ErrorBanner message={queryError} onDismiss={clearQueryError} />

          {showUploadPanel && (
            <CsvUploadDropzone
              onUpload={handleUpload}
              uploading={uploading}
              uploadProgress={uploadProgress}
              onClose={() => setShowUploadPanel(false)}
              compact
            />
          )}

          {loadingList && !activeDataset ? (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Spinner />
                <span>Loading datasets...</span>
              </div>
            </div>
          ) : !activeDataset ? (
            <div className="space-y-4">
              {!showUploadPanel && (
                <CsvUploadDropzone
                  onUpload={handleUpload}
                  uploading={uploading}
                  uploadProgress={uploadProgress}
                />
              )}
              <EmptyState
                icon={Upload}
                title="Ready to explore your CSV data"
                description="Upload any CSV file above to inspect its columns, sort records, and apply multiple dynamic filters simultaneously."
                action={
                  !showUploadPanel && (
                    <Button variant="primary" onClick={() => setShowUploadPanel(true)}>
                      <Upload className="h-4 w-4" />
                      Select CSV File
                    </Button>
                  )
                }
              />
            </div>
          ) : (
            <>
              <FilterBar
                columns={columns}
                filters={filters}
                activeFilters={activeFilters}
                matchMode={matchMode}
                onMatchModeChange={setMatchMode}
                onAddFilter={addFilter}
                onUpdateFilter={updateFilter}
                onToggleFilter={toggleFilter}
                onRemoveFilter={removeFilter}
                onClearFilters={clearFilters}
              />

              <DataTable
                columns={columns}
                visibleColumnKeys={visibleColumnKeys}
                onToggleColumn={handleToggleColumn}
                onShowAllColumns={handleShowAllColumns}
                rows={rows}
                pagination={pagination}
                loading={queryingRows}
                exporting={exporting}
                search={search}
                onSearchChange={setSearch}
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSort={handleSort}
                onPageChange={setPage}
                limit={limit}
                onLimitChange={setLimit}
                onExportCsv={handleExport}
                onQuickFilterColumn={(key) => addFilter(key)}
                onResetAll={handleResetAll}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
