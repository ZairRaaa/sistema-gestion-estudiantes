-- ============================================
-- Script de Base de Datos - Sistema de Gestión de Estudiantes
-- UNCP - Desarrollo de Aplicaciones Web
-- ============================================

-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS sistema_estudiantes;
USE sistema_estudiantes;

-- ============================================
-- Tabla: usuarios
-- Descripción: Almacena los usuarios del sistema para autenticación
-- ============================================
CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    correo VARCHAR(160) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    CONSTRAINT uk_usuarios_correo UNIQUE (correo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Tabla: estudiantes
-- Descripción: Almacena la información de los estudiantes
-- ============================================
CREATE TABLE IF NOT EXISTS estudiantes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(40) NOT NULL UNIQUE,
    dni VARCHAR(20) NOT NULL UNIQUE,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo_electronico VARCHAR(160) NOT NULL,
    carrera_profesional VARCHAR(150) NOT NULL,
    CONSTRAINT uk_estudiantes_codigo UNIQUE (codigo),
    CONSTRAINT uk_estudiantes_dni UNIQUE (dni)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Datos de prueba para usuarios
-- ============================================
-- Nota: La contraseña debe ser encriptada por la aplicación
-- Estos son ejemplos con contraseñas en texto plano para pruebas iniciales
INSERT INTO usuarios (correo, password) VALUES 
('admin@uncp.edu.pe', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'),
('usuario@uncp.edu.pe', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');

-- ============================================
-- Datos de prueba para estudiantes
-- ============================================
INSERT INTO estudiantes (codigo, dni, nombres, apellidos, correo_electronico, carrera_profesional) VALUES
('2020100001', '71234567', 'Juan Carlos', 'Pérez García', 'juan.perez@uncp.edu.pe', 'Ingeniería de Sistemas'),
('2020100002', '72345678', 'María Elena', 'López Ramírez', 'maria.lopez@uncp.edu.pe', 'Ingeniería de Sistemas'),
('2020100003', '73456789', 'Pedro Miguel', 'Torres Sánchez', 'pedro.torres@uncp.edu.pe', 'Ingeniería Civil'),
('2020100004', '74567890', 'Ana Lucía', 'Rodríguez Flores', 'ana.rodriguez@uncp.edu.pe', 'Ingeniería Mecánica'),
('2020100005', '75678901', 'Carlos Alberto', 'Gómez Vargas', 'carlos.gomez@uncp.edu.pe', 'Ingeniería Eléctrica'),
('2020100006', '76789012', 'Rosa María', 'Hernández Cruz', 'rosa.hernandez@uncp.edu.pe', 'Ingeniería Industrial'),
('2020100007', '77890123', 'Luis Fernando', 'Martínez Silva', 'luis.martinez@uncp.edu.pe', 'Ingeniería de Sistemas'),
('2020100008', '78901234', 'Carmen Julia', 'Díaz Morales', 'carmen.diaz@uncp.edu.pe', 'Ingeniería Civil'),
('2020100009', '79012345', 'Jorge Eduardo', 'Ramírez Castro', 'jorge.ramirez@uncp.edu.pe', 'Ingeniería de Sistemas'),
('2020100010', '70123456', 'Patricia Isabel', 'Vega Ruiz', 'patricia.vega@uncp.edu.pe', 'Ingeniería Mecánica');

-- ============================================
-- Índices para mejorar el rendimiento
-- ============================================
CREATE INDEX idx_estudiantes_apellidos ON estudiantes(apellidos);
CREATE INDEX idx_estudiantes_codigo ON estudiantes(codigo);
CREATE INDEX idx_estudiantes_dni ON estudiantes(dni);
CREATE INDEX idx_usuarios_correo ON usuarios(correo);

-- ============================================
-- Consultas de verificación
-- ============================================
-- Verificar usuarios creados
SELECT COUNT(*) as total_usuarios FROM usuarios;

-- Verificar estudiantes creados
SELECT COUNT(*) as total_estudiantes FROM estudiantes;

-- Listar todos los estudiantes
SELECT * FROM estudiantes ORDER BY apellidos, nombres;

-- ============================================
-- Fin del script
-- ============================================
