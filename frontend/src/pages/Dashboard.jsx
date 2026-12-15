import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  LogOut,
  GraduationCap,
  AlertCircle
} from 'lucide-react';
import StudentModal from '../components/StudentModal';
import ConfirmModal from '../components/ConfirmModal';
import { authService } from '../services/authService';
import { studentService } from '../services/studentService';
import '../styles/Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState('');

  // Cargar estudiantes al montar el componente
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    setError('');
    const result = await studentService.getAll();
    
    if (result.success) {
      setStudents(result.data);
    } else {
      setError(result.error);
      // Usar datos de ejemplo si falla la conexión
      const mockStudents = [
        {
          id: 1,
          codigo: '2020100001',
          dni: '71234567',
          nombres: 'Juan Carlos',
          apellidos: 'Pérez García',
          correo: 'juan.perez@uncp.edu.pe',
          carrera: 'Ingeniería de Sistemas'
        },
        {
          id: 2,
          codigo: '2020100002',
          dni: '72345678',
          nombres: 'María Elena',
          apellidos: 'López Ramírez',
          correo: 'maria.lopez@uncp.edu.pe',
          carrera: 'Ingeniería de Sistemas'
        }
      ];
      setStudents(mockStudents);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleOpenModal = (student = null) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  const handleSaveStudent = async (studentData) => {
    if (selectedStudent) {
      // Editar estudiante existente
      const result = await studentService.update(selectedStudent.id, studentData);
      if (result.success) {
        setStudents(prev => prev.map(s => 
          s.id === selectedStudent.id ? { ...result.data } : s
        ));
      } else {
        // Fallback local si falla la conexión
        setStudents(prev => prev.map(s => 
          s.id === selectedStudent.id ? { ...studentData, id: s.id } : s
        ));
      }
    } else {
      // Crear nuevo estudiante
      const result = await studentService.create(studentData);
      if (result.success) {
        setStudents(prev => [...prev, result.data]);
      } else {
        // Fallback local si falla la conexión
        const newStudent = {
          ...studentData,
          id: Date.now()
        };
        setStudents(prev => [...prev, newStudent]);
      }
    }
    handleCloseModal();
  };

  const handleOpenConfirm = (student) => {
    setStudentToDelete(student);
    setIsConfirmOpen(true);
  };

  const handleCloseConfirm = () => {
    setIsConfirmOpen(false);
    setStudentToDelete(null);
  };

  const handleConfirmDelete = async () => {
    setDeleteLoading(true);
    const result = await studentService.delete(studentToDelete.id);
    
    if (result.success || !result.success) {
      // Eliminar de la lista local
      setStudents(prev => prev.filter(s => s.id !== studentToDelete.id));
    }
    
    setDeleteLoading(false);
    handleCloseConfirm();
  };

  const filteredStudents = students.filter(student =>
    student.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.codigo.includes(searchTerm) ||
    student.dni.includes(searchTerm)
  );

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <GraduationCap size={32} />
          <h2>UNCP</h2>
          <p>Gestión de Estudiantes</p>
        </div>

        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <Users size={20} />
            <span>Estudiantes</span>
          </a>
        </nav>

        <button onClick={handleLogout} className="btn-logout">
          <LogOut size={20} />
          <span>Cerrar Sesión</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="content-header">
          <div>
            <h1>Gestión de Estudiantes</h1>
            <p>Administra el registro de estudiantes de la UNCP</p>
          </div>
          <button className="btn-add" onClick={() => handleOpenModal()}>
            <Plus size={20} />
            Nuevo Estudiante
          </button>
        </header>

        {/* Search Bar */}
        <div className="search-container">
          <Search size={20} />
          <input
            type="text"
            placeholder="Buscar por nombre, apellido, código o DNI..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Students Table */}
        <div className="table-container">
          {loading ? (
            <div className="loading">Cargando estudiantes...</div>
          ) : filteredStudents.length === 0 ? (
            <div className="empty-state">
              <Users size={48} />
              <p>No se encontraron estudiantes</p>
            </div>
          ) : (
            <table className="students-table">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>DNI</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Correo</th>
                  <th>Carrera</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.codigo}</td>
                    <td>{student.dni}</td>
                    <td>{student.nombres}</td>
                    <td>{student.apellidos}</td>
                    <td>{student.correo}</td>
                    <td>{student.carrera}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon btn-edit"
                          onClick={() => handleOpenModal(student)}
                          title="Editar"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="btn-icon btn-delete"
                          onClick={() => handleOpenConfirm(student)}
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="table-footer">
          <p>Total de estudiantes: <strong>{filteredStudents.length}</strong></p>
        </div>
      </main>

      {/* Modales */}
      <StudentModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveStudent}
        student={selectedStudent}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={handleCloseConfirm}
        onConfirm={handleConfirmDelete}
        title="¿Eliminar estudiante?"
        message={`¿Está seguro que desea eliminar a ${studentToDelete?.nombres} ${studentToDelete?.apellidos}? Esta acción no se puede deshacer.`}
        loading={deleteLoading}
      />
    </div>
  );
}

export default Dashboard;
