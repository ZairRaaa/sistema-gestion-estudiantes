package pe.edu.uncp.sistemaestudiantes.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record EstudianteRequest(
        @NotBlank(message = "El código es obligatorio") String codigo,
        @NotBlank(message = "El DNI es obligatorio") String dni,
        @NotBlank(message = "Los nombres son obligatorios") String nombres,
        @NotBlank(message = "Los apellidos son obligatorios") String apellidos,
        @NotBlank(message = "El correo electrónico es obligatorio")
        @Email(message = "El correo electrónico no tiene un formato válido")
        String correoElectronico,
        @NotBlank(message = "La carrera profesional es obligatoria") String carreraProfesional) {
}
