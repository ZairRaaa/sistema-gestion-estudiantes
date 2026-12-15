import api from './api';

// Servicio de estudiantes
export const studentService = {
  // Obtener todos los estudiantes
  getAll: async () => {
    try {
      const response = await api.get('/students');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al obtener estudiantes' 
      };
    }
  },

  // Obtener un estudiante por ID
  getById: async (id) => {
    try {
      const response = await api.get(`/students/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al obtener estudiante' 
      };
    }
  },

  // Crear nuevo estudiante
  create: async (studentData) => {
    try {
      const response = await api.post('/students', studentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al crear estudiante' 
      };
    }
  },

  // Actualizar estudiante
  update: async (id, studentData) => {
    try {
      const response = await api.put(`/students/${id}`, studentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al actualizar estudiante' 
      };
    }
  },

  // Eliminar estudiante
  delete: async (id) => {
    try {
      const response = await api.delete(`/students/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al eliminar estudiante' 
      };
    }
  }
};
