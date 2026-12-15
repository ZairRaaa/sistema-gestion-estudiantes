import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Save } from 'lucide-react';
import '../styles/Modal.css';

function StudentModal({ isOpen, onClose, onSave, student }) {
  const [formData, setFormData] = useState({
    codigo: '',
    dni: '',
    nombres: '',
    apellidos: '',
    correo: '',
    carrera: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (student) {
      setFormData(student);
    } else {
      setFormData({
        codigo: '',
        dni: '',
        nombres: '',
        apellidos: '',
        correo: '',
        carrera: ''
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

    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
      newErrors.correo = 'El correo no es válido';
    }

    if (!formData.carrera.trim()) {
      newErrors.carrera = 'La carrera es obligatoria';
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
    
    // TODO: Integrar con backend en fase posterior
    setTimeout(() => {
      onSave(formData);
      setLoading(false);
      onClose();
    }, 500);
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
            <label htmlFor="correo">Correo Electrónico *</label>
            <input
              type="email"
              id="correo"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              placeholder="estudiante@uncp.edu.pe"
              disabled={loading}
              className={errors.correo ? 'error' : ''}
            />
            {errors.correo && (
              <span className="field-error">
                <AlertCircle size={14} /> {errors.correo}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="carrera">Carrera Profesional *</label>
            <select
              id="carrera"
              name="carrera"
              value={formData.carrera}
              onChange={handleChange}
              disabled={loading}
              className={errors.carrera ? 'error' : ''}
            >
              <option value="">Seleccione una carrera</option>
              <option value="Ingeniería de Sistemas">Ingeniería de Sistemas</option>
              <option value="Ingeniería Civil">Ingeniería Civil</option>
              <option value="Ingeniería Mecánica">Ingeniería Mecánica</option>
              <option value="Ingeniería Eléctrica">Ingeniería Eléctrica</option>
              <option value="Ingeniería Industrial">Ingeniería Industrial</option>
            </select>
            {errors.carrera && (
              <span className="field-error">
                <AlertCircle size={14} /> {errors.carrera}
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
