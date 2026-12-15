package pe.edu.uncp.sistemaestudiantes.dto;

import java.time.Instant;

public record ErrorResponse(Instant timestamp, int status, String error, String message) {
}
