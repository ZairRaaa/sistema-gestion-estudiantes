# Contrato de API

## Autenticación

### POST /register

Crea una cuenta de acceso.

Solicitud:

{
  "correo": "usuario@ejemplo.com",
  "password": "ClaveDeEjemplo123"
}

### POST /login

Autentica la cuenta y devuelve un JWT.

Solicitud:

{
  "correo": "usuario@ejemplo.com",
  "password": "ClaveDeEjemplo123"
}

Respuesta esperada:

{
  "token": "<jwt>",
  "tokenType": "Bearer"
}

## Estudiantes

Todas las rutas requieren el encabezado:

Authorization: Bearer <jwt>

Campos del estudiante:

- codigo: texto
- dni: texto
- nombres: texto
- apellidos: texto
- correoElectronico: texto
- carreraProfesional: texto

### GET /students

Lista los estudiantes.

### POST /students

Registra un estudiante.

Solicitud:

{
  "codigo": "20260001",
  "dni": "12345678",
  "nombres": "Ana María",
  "apellidos": "Pérez Soto",
  "correoElectronico": "ana@example.com",
  "carreraProfesional": "Ingeniería de Sistemas"
}

### PUT /students/{id}

Actualiza los campos del estudiante indicado.

### DELETE /students/{id}

Elimina el estudiante indicado.