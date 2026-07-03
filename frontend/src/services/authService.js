import axiosClient from '../api/axiosClient.js';

export const authService = {
  login: (credentials) => axiosClient.post('/auth/login', credentials),
  register: (userData) => axiosClient.post('/auth/register', userData),
  getProfile: () => axiosClient.get('/auth/profile'),
};

export default authService;
