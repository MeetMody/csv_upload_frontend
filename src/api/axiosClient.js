import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export const axiosClient = axios.create({
  baseURL,
  timeout: 60000,
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverMessage = error.response?.data?.message;
    const details = error.response?.data?.details;
    const normalizedError = new Error(
      serverMessage || error.message || 'An unexpected network error occurred.'
    );
    normalizedError.statusCode = error.response?.status;
    normalizedError.details = details;
    return Promise.reject(normalizedError);
  }
);
