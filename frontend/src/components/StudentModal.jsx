import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Save } from 'lucide-react';
import '../styles/Modal.css';

function StudentModal({ isOpen, onClose, onSave, student }) {
  const [formData, setFormData] = useState({
    codigo: '',
    dni: '',
    nombres: '',
    apellidos: '',
    correoElectronico: '',
    carreraProfesional: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (student) {
      setFormData({
        codigo: student.codigo || '',
        dni: student.dni || '',
        nombres: student.nombres || '',
        apellidos: student.apellidos || '',
        correoElectronico: student.correoElectronico || '',
        carreraProfesional: student.carreraProfesional || ''
      });
    } else {
      setFormData({
        codigo: '',
        dni: '',
        nombres: '',
        apellidos: '',
        correoElectronico: '',
        carreraProfesional: ''
      });
    }
    setErrors({});
  }, [student, isOpen]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.codigo.trim()) {
      newErrors.codigo = 'El código es obligatorio';
    }

    if (!formData.dni.trim()) {
      newErrors.dni = 'El DNI es obligatorio';
    } else if (!/^\d{8}$/.test(formData.dni)) {
      newErrors.dni = 'El DNI debe tener 8 dígitos';
    }

    if (!formData.nombres.trim()) {
      newErrors.nombres = 'Los nombres son obligatorios';
    }

    if (!formData.apellidos.trim()) {
      newErrors.apellidos = 'Los apellidos son obligatorios';
    }

    if (!formData.correoElectronico.trim()) {
      newErrors.correoElectronico = 'El correo es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correoElectronico)) {
      newErrors.correoElectronico = 'El correo no es válido';
    }

    if (!formData.carreraProfesional.trim()) {
      newErrors.carreraProfesional = 'La carrera es obligatoria';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo actual
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    const result = await onSave(formData);
    if (result?.success === false) {
      setErrors(prev => ({ ...prev, general: result.error }));
    } else {
      setLoading(false);
      onClose();
    }
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{student ? 'Editar Estudiante' : 'Nuevo Estudiante'}</h2>
          <button className="btn-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {errors.general && (
            <div className="error-message">
              <AlertCircle size={18} /> {errors.general}
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="codigo">Código *</label>
              <input
                type="text"
                id="codigo"
                name="codigo"
                value={formData.codigo}
                onChange={handleChange}
                placeholder="2020100001"
                disabled={loading}
                className={errors.codigo ? 'error' : ''}
              />
          {errors.codigo && (
                <span className="field-error">
                  <AlertCircle size={14} /> {errors.codigo}
                </span>
          )}
            </div>

            <div className="form-group">
              <label htmlFor="dni">DNI *</label>
              <input
                type="text"
                id="dni"
                name="dni"
                value={formData.dni}
                onChange={handleChange}
                placeholder="71234567"
                maxLength="8"
                disabled={loading}
                className={errors.dni ? 'error' : ''}
              />
              {errors.dni && (
                <span className="field-error">
                  <AlertCircle size={14} /> {errors.dni}
                </span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombres">Nombres *</label>
              <input
                type="text"
                id="nombres"
                name="nombres"
                value={formData.nombres}
                onChange={handleChange}
                placeholder="Juan Carlos"
                disabled={loading}
                className={errors.nombres ? 'error' : ''}
              />
              {errors.nombres && (
                <span className="field-error">
                  <AlertCircle size={14} /> {errors.nombres}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="apellidos">Apellidos *</label>
              <input
                type="text"
                id="apellidos"
                name="apellidos"
                value={formData.apellidos}
                onChange={handleChange}
                placeholder="Pérez García"
                disabled={loading}
                className={errors.apellidos ? 'error' : ''}
              />
              {errors.apellidos && (
                <span className="field-error">
                  <AlertCircle size={14} /> {errors.apellidos}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="correoElectronico">Correo Electrónico *</label>
            <input
              type="email"
              id="correoElectronico"
              name="correoElectronico"
              value={formData.correoElectronico}
              onChange={handleChange}
              placeholder="estudiante@uncp.edu.pe"
              disabled={loading}
              className={errors.correoElectronico ? 'error' : ''}
            />
            {errors.correoElectronico && (
              <span className="field-error">
                <AlertCircle size={14} /> {errors.correoElectronico}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="carreraProfesional">Carrera Profesional *</label>
            <select
              id="carreraProfesional"
              name="carreraProfesional"
              value={formData.carreraProfesional}
              onChange={handleChange}
              disabled={loading}
              className={errors.carreraProfesional ? 'error' : ''}
            >
              <option value="">Seleccione una carrera</option>
              <option value="Ingeniería de Sistemas">Ingeniería de Sistemas</option>
              <option value="Ingeniería Civil">Ingeniería Civil</option>
              <option value="Ingeniería Mecánica">Ingeniería Mecánica</option>
              <option value="Ingeniería Eléctrica">Ingeniería Eléctrica</option>
              <option value="Ingeniería Industrial">Ingeniería Industrial</option>
            </select>
            {errors.carreraProfesional && (
              <span className="field-error">
                <AlertCircle size={14} /> {errors.carreraProfesional}
              </span>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose} disabled={loading}>
              Cancelar
            </button>
            <button type="submit" className="btn-save" disabled={loading}>
              <Save size={18} />
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentModal;
