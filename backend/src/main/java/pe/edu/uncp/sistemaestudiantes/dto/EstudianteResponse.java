package pe.edu.uncp.sistemaestudiantes.dto;

public record EstudianteResponse(
        Long id,
        String codigo,
        String dni,
        String nombres,
        String apellidos,
        String correoElectronico,
        String carreraProfesional) {
}
