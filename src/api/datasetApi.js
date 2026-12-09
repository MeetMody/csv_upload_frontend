import { axiosClient } from './axiosClient';

export async function uploadCsvFile(file, name, onUploadProgress) {
  const formData = new FormData();
  formData.append('file', file);
  if (name) {
    formData.append('name', name);
  }

  const response = await axiosClient.post('/datasets/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (progressEvent) => {
      if (!onUploadProgress || !progressEvent.total) return;
      const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      onUploadProgress(percent);
    },
  });

  return response.data.data.dataset;
}

export async function fetchDatasets() {
  const response = await axiosClient.get('/datasets');
  return response.data.data.datasets;
}

export async function queryDatasetRows(datasetId, queryPayload) {
  const response = await axiosClient.post(`/datasets/${datasetId}/query`, queryPayload);
  return response.data.data;
}

export async function exportFilteredCsv(datasetId, queryPayload) {
  const response = await axiosClient.post(`/datasets/${datasetId}/export`, queryPayload, {
    responseType: 'blob',
  });
  return response;
}

export async function deleteDataset(datasetId) {
  const response = await axiosClient.delete(`/datasets/${datasetId}`);
  return response.data.data;
}
