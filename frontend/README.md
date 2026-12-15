# Sistema de Gestión de Estudiantes - Frontend

Aplicación frontend desarrollada con React + Vite para la gestión de estudiantes de la UNCP.

## Tecnologías

- React 18
- Vite 5
- React Router DOM
- Axios
- Lucide React (iconos)
- CSS moderno

## Configuración

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno en `.env`:
```
VITE_API_URL=http://localhost:8081
```

3. Ejecutar en modo desarrollo:
```bash
npm run dev
```

4. Construir para producción:
```bash
npm run build
```

## Estructura del Proyecto

```
frontend/
├── public/           # Archivos estáticos
├── src/
│   ├── components/   # Componentes reutilizables
│   ├── pages/        # Páginas/vistas
│   ├── services/     # Servicios API
│   ├── styles/       # Estilos CSS
│   ├── utils/        # Utilidades
│   ├── App.jsx       # Componente principal
│   └── main.jsx      # Punto de entrada
├── .env              # Variables de entorno
├── index.html        # HTML principal
├── package.json      # Dependencias
└── vite.config.js    # Configuración de Vite
```

## Funcionalidades

- ✅ Autenticación (Login/Registro)
- ✅ Rutas protegidas con JWT
- ✅ CRUD completo de estudiantes
- ✅ Validación de formularios
- ✅ Diseño responsive
- ✅ Manejo de errores

## Desarrolladores

- Zair (Frontend)
- Favio (Backend)

**Proyecto Final - Desarrollo de Aplicaciones Web - UNCP**
