import { useCallback, useEffect, useState } from 'react';
import { deleteDataset, fetchDatasets, uploadCsvFile } from '../api/datasetApi';

export function useDatasets() {
  const [datasets, setDatasets] = useState([]);
  const [activeDatasetId, setActiveDatasetId] = useState(null);
  const [loadingList, setLoadingList] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const loadDatasets = useCallback(async () => {
    setLoadingList(true);
    setError('');
    try {
      const list = await fetchDatasets();
      setDatasets(list);
      setActiveDatasetId((prev) => {
        if (prev && list.some((d) => d._id === prev)) return prev;
        return list[0]?._id || null;
      });
    } catch (err) {
      setError(err.message || 'Failed to load datasets.');
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    loadDatasets();
  }, [loadDatasets]);

  const handleUpload = useCallback(async (file, name) => {
    setUploading(true);
    setUploadProgress(0);
    setError('');
    try {
      const created = await uploadCsvFile(file, name, setUploadProgress);
      setDatasets((prev) => [created, ...prev]);
      setActiveDatasetId(created._id);
      return created;
    } catch (err) {
      setError(err.message || 'Failed to upload CSV.');
      throw err;
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }, []);

  const handleDelete = useCallback(async (id) => {
    setDeletingId(id);
    setError('');
    try {
      await deleteDataset(id);
      setDatasets((prev) => {
        const remaining = prev.filter((d) => d._id !== id);
        setActiveDatasetId((current) =>
          current === id ? remaining[0]?._id || null : current
        );
        return remaining;
      });
    } catch (err) {
      setError(err.message || 'Failed to delete dataset.');
    } finally {
      setDeletingId(null);
    }
  }, []);

  const activeDataset = datasets.find((d) => d._id === activeDatasetId) || null;

  return {
    datasets,
    activeDataset,
    activeDatasetId,
    setActiveDatasetId,
    loadingList,
    uploading,
    uploadProgress,
    deletingId,
    error,
    clearError: () => setError(''),
    handleUpload,
    handleDelete,
  };
}
