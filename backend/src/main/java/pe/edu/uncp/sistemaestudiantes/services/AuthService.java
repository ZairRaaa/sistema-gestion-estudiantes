package pe.edu.uncp.sistemaestudiantes.services;

import java.util.Locale;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.edu.uncp.sistemaestudiantes.dto.AuthRequest;
import pe.edu.uncp.sistemaestudiantes.dto.AuthResponse;
import pe.edu.uncp.sistemaestudiantes.dto.UsuarioResponse;
import pe.edu.uncp.sistemaestudiantes.models.Usuario;
import pe.edu.uncp.sistemaestudiantes.repo.UsuarioRepository;
import pe.edu.uncp.sistemaestudiantes.security.JwtService;

@Service
public class AuthService implements UserDetailsService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public UsuarioResponse registrar(AuthRequest request) {
        String correo = normalizarCorreo(request.correo());
        if (usuarioRepository.existsByCorreo(correo)) {
            throw new ConflictException("El correo ya está registrado");
        }
        Usuario usuario = usuarioRepository.save(new Usuario(correo, passwordEncoder.encode(request.password())));
        return new UsuarioResponse(usuario.getId(), usuario.getCorreo());
    }

    public AuthResponse iniciarSesion(AuthRequest request) {
        String correo = normalizarCorreo(request.correo());
        Usuario usuario = usuarioRepository.findByCorreo(correo)
                .orElseThrow(() -> new BadCredentialsException("Correo o contraseña inválidos"));
        if (!passwordEncoder.matches(request.password(), usuario.getPassword())) {
            throw new BadCredentialsException("Correo o contraseña inválidos");
        }
        return new AuthResponse(jwtService.generateToken(correo), "Bearer");
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Usuario usuario = usuarioRepository.findByCorreo(normalizarCorreo(username))
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado"));
        return User.withUsername(usuario.getCorreo())
                .password(usuario.getPassword())
                .roles("USER")
                .build();
    }

    private String normalizarCorreo(String correo) {
        return correo.trim().toLowerCase(Locale.ROOT);
    }
}
