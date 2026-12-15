package pe.edu.uncp.sistemaestudiantes.services;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.edu.uncp.sistemaestudiantes.dto.EstudianteRequest;
import pe.edu.uncp.sistemaestudiantes.dto.EstudianteResponse;
import pe.edu.uncp.sistemaestudiantes.models.Estudiante;
import pe.edu.uncp.sistemaestudiantes.repo.EstudianteRepository;

@Service
public class StudentService {

    private final EstudianteRepository estudianteRepository;

    public StudentService(EstudianteRepository estudianteRepository) {
        this.estudianteRepository = estudianteRepository;
    }

    @Transactional(readOnly = true)
    public List<EstudianteResponse> listar() {
        return estudianteRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional
    public EstudianteResponse crear(EstudianteRequest request) {
        validarDuplicados(request, null);
        try {
            return toResponse(estudianteRepository.save(toEntity(request)));
        } catch (DataIntegrityViolationException exception) {
            throw new ConflictException("El código o DNI ya está registrado");
        }
    }

    @Transactional
    public EstudianteResponse actualizar(Long id, EstudianteRequest request) {
        Estudiante estudiante = buscar(id);
        validarDuplicados(request, id);
        estudiante.actualizar(request.codigo(), request.dni(), request.nombres(), request.apellidos(),
                request.correoElectronico(), request.carreraProfesional());
        try {
            return toResponse(estudianteRepository.save(estudiante));
        } catch (DataIntegrityViolationException exception) {
            throw new ConflictException("El código o DNI ya está registrado");
        }
    }

    @Transactional
    public void eliminar(Long id) {
        Estudiante estudiante = buscar(id);
        estudianteRepository.delete(estudiante);
    }

    private Estudiante buscar(Long id) {
        return estudianteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No existe el estudiante con id " + id));
    }

    private void validarDuplicados(EstudianteRequest request, Long id) {
        boolean codigoDuplicado = id == null
                ? estudianteRepository.existsByCodigo(request.codigo())
                : estudianteRepository.existsByCodigoAndIdNot(request.codigo(), id);
        if (codigoDuplicado) {
            throw new ConflictException("El código ya está registrado");
        }

        boolean dniDuplicado = id == null
                ? estudianteRepository.existsByDni(request.dni())
                : estudianteRepository.existsByDniAndIdNot(request.dni(), id);
        if (dniDuplicado) {
            throw new ConflictException("El DNI ya está registrado");
        }
    }

    private Estudiante toEntity(EstudianteRequest request) {
        return new Estudiante(request.codigo(), request.dni(), request.nombres(), request.apellidos(),
                request.correoElectronico(), request.carreraProfesional());
    }

    private EstudianteResponse toResponse(Estudiante estudiante) {
        return new EstudianteResponse(estudiante.getId(), estudiante.getCodigo(), estudiante.getDni(),
                estudiante.getNombres(), estudiante.getApellidos(), estudiante.getCorreoElectronico(),
                estudiante.getCarreraProfesional());
    }
}
