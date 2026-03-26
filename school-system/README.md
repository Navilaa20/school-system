# School System - Microservicios

## Requisitos
- Docker y Docker Compose
- Java 17 (para desarrollo local)
- Node.js 20 (para desarrollo local del frontend)

## Levantar todo con Docker

```bash
cd school-system
docker-compose up --build
```

## URLs disponibles

| Servicio        | URL                          |
|-----------------|------------------------------|
| Frontend        | http://localhost:4200        |
| API Gateway     | http://localhost:8080        |
| Eureka Dashboard| http://localhost:8761        |
| Auth Service    | http://localhost:8084        |
| Student Service | http://localhost:8081        |
| Enrollment      | http://localhost:8082        |
| Grades          | http://localhost:8083        |

## Endpoints principales

### Auth
- POST /api/auth/login
- POST /api/auth/register?role=ADMIN|TEACHER|STUDENT

### Estudiantes
- GET    /api/students
- GET    /api/students/{id}
- GET    /api/students/search?q=nombre
- POST   /api/students
- PUT    /api/students/{id}
- DELETE /api/students/{id}

### Inscripciones
- GET   /api/enrollments/student/{studentId}
- POST  /api/enrollments
- PATCH /api/enrollments/{id}/drop

### Calificaciones
- GET  /api/grades/student/{studentId}
- GET  /api/grades/student/{studentId}/average
- POST /api/grades
- PUT  /api/grades/{id}

## Desarrollo local (sin Docker)

1. Levantar solo las bases de datos:
```bash
docker-compose up postgres-students postgres-enrollment postgres-grades postgres-auth eureka-server
```

2. Correr cada servicio con Maven:
```bash
cd backend/student-service
mvn spring-boot:run
```

3. Frontend:
```bash
cd frontend/school-app
npm install
npm start
```
