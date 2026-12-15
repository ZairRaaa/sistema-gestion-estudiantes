import api from './api';
import { TOKEN_KEY } from '../utils/constants';

const getErrorMessage = (error, fallback) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (!error.response) {
    return 'No se pudo conectar con el backend. Verifica que Spring Boot esté ejecutándose en http://localhost:8081.';
  }

  return fallback;
};

const normalizeCredentials = (credentials = {}) => ({
  correo: (credentials.correo ?? credentials.email ?? '').trim(),
  password: credentials.password ?? ''
});

// Servicio de autenticación
export const authService = {
  // Registrar nuevo usuario
  register: async (userData) => {
    try {
      const response = await api.post('/register', normalizeCredentials(userData));
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getErrorMessage(error, 'Error al registrar usuario')
      };
    }
  },

  // Iniciar sesión
  login: async (credentials) => {
    try {
      const response = await api.post('/login', normalizeCredentials(credentials));
      if (response.data.token) {
        localStorage.setItem(TOKEN_KEY, response.data.token);
      }
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getErrorMessage(error, 'Error al iniciar sesión')
      };
    }
  },

  // Cerrar sesión
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
  },

  // Verificar si hay sesión activa
  isAuthenticated: () => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  // Obtener token actual
  getToken: () => {
    return localStorage.getItem(TOKEN_KEY);
  }
};
