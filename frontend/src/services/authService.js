import api from './api';
import { TOKEN_KEY } from '../utils/constants';

// Servicio de autenticación
export const authService = {
  // Registrar nuevo usuario
  register: async (userData) => {
    try {
      // SIMULACIÓN TEMPORAL - Eliminar cuando backend esté listo
      console.log('Registro simulado:', userData);
      return { 
        success: true, 
        data: { message: 'Usuario registrado exitosamente' } 
      };
      
      // DESCOMENTAR cuando backend esté listo:
      // const response = await api.post('/register', userData);
      // return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al registrar usuario' 
      };
    }
  },

  // Iniciar sesión
  login: async (credentials) => {
    try {
      // SIMULACIÓN TEMPORAL - Eliminar cuando backend esté listo
      console.log('Login simulado:', credentials);
      const fakeToken = 'fake_jwt_token_' + Date.now();
      localStorage.setItem(TOKEN_KEY, fakeToken);
      return { 
        success: true, 
        data: { token: fakeToken, usuario: credentials.email } 
      };
      
      // DESCOMENTAR cuando backend esté listo:
      // const response = await api.post('/login', credentials);
      // if (response.data.token) {
      //   localStorage.setItem(TOKEN_KEY, response.data.token);
      // }
      // return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al iniciar sesión' 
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
