import axios from 'axios';
import { API_BASE_URL, ENDPOINTS } from '../api';

const authService = {
  login: async (credentials) => {
    const { path, method } = ENDPOINTS.AUTH.LOGIN;
    const response = await axios({
      url: `${API_BASE_URL}${path}`,
      method,
      data: credentials,
    });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  register: async (userData) => {
    const { path, method } = ENDPOINTS.AUTH.SIGNUP;
    const response = await axios({
      url: `${API_BASE_URL}${path}`,
      method,
      data: userData,
    });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getToken: () => {
    return localStorage.getItem('token');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

export default authService;
