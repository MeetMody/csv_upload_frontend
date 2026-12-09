import { useCallback, useEffect, useMemo, useState } from 'react';
import { getDefaultOperatorForType, getOperatorMeta } from '../constants/filterConfig';

function createFilterId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `flt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function isFilterComplete(filter, columns) {
  if (!filter || filter.enabled === false) return false;
  const col = columns.find((c) => c.key === filter.column);
  if (!col) return false;

  const opMeta = getOperatorMeta(col.type, filter.operator);
  if (opMeta?.unary) return true;

  const hasFirst = String(filter.value ?? '').trim() !== '';
  if (!hasFirst) return false;

  if (opMeta?.range) {
    return String(filter.secondValue ?? '').trim() !== '';
  }

  return true;
}

export function useFilters(columns = []) {
  const [filters, setFilters] = useState([]);
  const [matchMode, setMatchMode] = useState('AND');

  // Reset filters when switching to a dataset with a different column schema
  const schemaSignature = columns.map((c) => `${c.key}:${c.type}`).join('|');
  useEffect(() => {
    setFilters([]);
    setMatchMode('AND');
  }, [schemaSignature]);

  const addFilter = useCallback(
    (preferredColumnKey) => {
      if (!columns.length) return;
      const targetCol =
        columns.find((c) => c.key === preferredColumnKey) || columns[0];
      const defaultOperator = getDefaultOperatorForType(targetCol.type);

      setFilters((prev) => [
        ...prev,
        {
          id: createFilterId(),
          column: targetCol.key,
          operator: defaultOperator,
          value: '',
          secondValue: '',
          enabled: true,
        },
      ]);
    },
    [columns]
  );

  const updateFilter = useCallback(
    (id, patch) => {
      setFilters((prev) =>
        prev.map((filter) => {
          if (filter.id !== id) return filter;

          if (patch.column && patch.column !== filter.column) {
            const newCol = columns.find((c) => c.key === patch.column);
            const nextOperator = getDefaultOperatorForType(newCol?.type || 'string');
            return {
              ...filter,
              column: patch.column,
              operator: nextOperator,
              value: '',
              secondValue: '',
              enabled: true,
            };
          }

          if (patch.operator && patch.operator !== filter.operator) {
            const col = columns.find((c) => c.key === filter.column);
            const opMeta = getOperatorMeta(col?.type || 'string', patch.operator);
            return {
              ...filter,
              operator: patch.operator,
              value: opMeta?.unary ? '' : filter.value,
              secondValue: opMeta?.range ? filter.secondValue : '',
            };
          }

          return { ...filter, ...patch };
        })
      );
    },
    [columns]
  );

  const toggleFilter = useCallback((id) => {
    setFilters((prev) =>
      prev.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f))
    );
  }, []);

  const removeFilter = useCallback((id) => {
    setFilters((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters([]);
  }, []);

  const activeFilters = useMemo(
    () => filters.filter((f) => isFilterComplete(f, columns)),
    [filters, columns]
  );

  return {
    filters,
    activeFilters,
    matchMode,
    setMatchMode,
    addFilter,
    updateFilter,
    toggleFilter,
    removeFilter,
    clearFilters,
  };
}
