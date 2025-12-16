import axios from 'axios';

const api = axios.create({
  // Backend corre en 8000. Los endpoints empiezan con /api (ej: /api/rutinas)
  baseURL: 'http://localhost:8000/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;