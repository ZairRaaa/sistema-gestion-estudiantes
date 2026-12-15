package pe.edu.uncp.sistemaestudiantes.controllers;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import pe.edu.uncp.sistemaestudiantes.dto.AuthRequest;
import pe.edu.uncp.sistemaestudiantes.dto.AuthResponse;
import pe.edu.uncp.sistemaestudiantes.dto.UsuarioResponse;
import pe.edu.uncp.sistemaestudiantes.services.AuthService;

@RestController
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<UsuarioResponse> register(@Valid @RequestBody AuthRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registrar(request));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody AuthRequest request) {
        return authService.iniciarSesion(request);
    }
}
