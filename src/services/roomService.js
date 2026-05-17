import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

export const getRooms = () => API.get('/rooms');
export const bookRooms = (count) => API.post('/rooms/book', { count });
export const randomOccupancy = () => API.post('/rooms/random');
export const resetAll = () => API.post('/rooms/reset');
