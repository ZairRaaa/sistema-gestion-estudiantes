// Constantes de la aplicación
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  STUDENTS: '/students'
};

export const TOKEN_KEY = 'auth_token';
