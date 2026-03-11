export const API_BASE_URL = import.meta.env.VITE_BASE_URL;

export const ENDPOINTS = {
  AUTH: {
    SIGNUP: {
      path: '/auth/signup',
      method: 'POST',
    },
    LOGIN: {
      path: '/auth/login',
      method: 'POST',
    },
    // Logout is usually frontend only (clearing tokens) 
    // but if there's a backend endpoint, it would go here.
  },
};
