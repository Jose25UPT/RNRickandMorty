import axios from 'axios';

export const rmApi = axios.create({
  baseURL: 'https://rickandmortyapi.com/api/',
  timeout: 8000,
});

rmApi.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.status === 404 ? 'Recurso no encontrado' : 'Error de red';
    return Promise.reject(new Error(msg));
  }
);