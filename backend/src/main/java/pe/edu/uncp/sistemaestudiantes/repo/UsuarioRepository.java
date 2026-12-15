package pe.edu.uncp.sistemaestudiantes.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import pe.edu.uncp.sistemaestudiantes.models.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByCorreo(String correo);

    boolean existsByCorreo(String correo);
}
