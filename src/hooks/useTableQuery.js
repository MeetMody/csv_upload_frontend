import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { exportFilteredCsv, queryDatasetRows } from '../api/datasetApi';

export function useTableQuery({ datasetId, activeFilters, matchMode }) {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState('rowIndex');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);

  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    filteredCount: 0,
    totalCount: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');

  const requestSeqRef = useRef(0);

  // Debounce global search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Serialize active filters to detect meaningful changes and debounce query execution
  const serializedFilters = useMemo(
    () => JSON.stringify(activeFilters),
    [activeFilters]
  );
  const [debouncedFiltersJson, setDebouncedFiltersJson] = useState('[]');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFiltersJson(serializedFilters);
    }, 250);
    return () => clearTimeout(timer);
  }, [serializedFilters]);

  // Reset table state when switching dataset
  useEffect(() => {
    setSearch('');
    setDebouncedSearch('');
    setSortBy('rowIndex');
    setSortOrder('asc');
    setPage(1);
  }, [datasetId]);

  // Reset to page 1 when filters, matchMode, search, or page size changes
  useEffect(() => {
    setPage(1);
  }, [debouncedFiltersJson, matchMode, debouncedSearch, limit]);

  const fetchRows = useCallback(async () => {
    if (!datasetId) {
      setRows([]);
      return;
    }

    const seq = ++requestSeqRef.current;
    setLoading(true);
    setError('');

    try {
      const parsedFilters = JSON.parse(debouncedFiltersJson);
      const data = await queryDatasetRows(datasetId, {
        filters: parsedFilters,
        matchMode,
        search: debouncedSearch,
        sortBy,
        sortOrder,
        page,
        limit,
      });

      if (seq === requestSeqRef.current) {
        setRows(data.rows);
        setPagination(data.pagination);
      }
    } catch (err) {
      if (seq === requestSeqRef.current) {
        setError(err.message || 'Failed to query dataset rows.');
      }
    } finally {
      if (seq === requestSeqRef.current) {
        setLoading(false);
      }
    }
  }, [datasetId, debouncedFiltersJson, matchMode, debouncedSearch, sortBy, sortOrder, page, limit]);

  useEffect(() => {
    fetchRows();
  }, [fetchRows]);

  const handleSort = useCallback((columnKey) => {
    setSortBy((prevSortBy) => {
      if (prevSortBy === columnKey) {
        setSortOrder((prevOrder) => (prevOrder === 'asc' ? 'desc' : 'asc'));
        return prevSortBy;
      }
      setSortOrder('asc');
      return columnKey;
    });
    setPage(1);
  }, []);

  const handleExport = useCallback(async () => {
    if (!datasetId || exporting) return;
    setExporting(true);
    setError('');

    try {
      const parsedFilters = JSON.parse(debouncedFiltersJson);
      const response = await exportFilteredCsv(datasetId, {
        filters: parsedFilters,
        matchMode,
        search: debouncedSearch,
        sortBy,
        sortOrder,
        page: 1,
        limit: 200,
      });

      const disposition = response.headers['content-disposition'] || '';
      const match = disposition.match(/filename="([^"]+)"/i);
      const fileName = match?.[1] || 'filtered_export.csv';

      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'text/csv;charset=utf-8;' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || 'Failed to export filtered CSV.');
    } finally {
      setExporting(false);
    }
  }, [datasetId, exporting, debouncedFiltersJson, matchMode, debouncedSearch, sortBy, sortOrder]);

  return {
    rows,
    pagination,
    loading,
    exporting,
    error,
    clearError: () => setError(''),
    search,
    setSearch,
    sortBy,
    sortOrder,
    handleSort,
    page,
    setPage,
    limit,
    setLimit,
    handleExport,
    refresh: fetchRows,
  };
}
