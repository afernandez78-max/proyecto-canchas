# Sistema de Reservas de Canchas

## Informacion del proyecto

- Estudiante: Adriana Fernandez Bonilla
- Curso: ECN-24 Desarrollo web en entorno servidor
- Proyecto final
- Version: 1.0
- Fecha: 27 de diciembre de 2026

## Descripcion

El sistema permite administrar canchas deportivas y sus reservas mediante una aplicacion web.

Los usuarios pueden consultar, registrar, editar y eliminar canchas y reservas, aplicar filtros y consultar estadisticas sobre el estado de las reservas.

## Tecnologias utilizadas

- Angular
- TypeScript
- HTML y CSS
- Node.js
- Express
- MongoDB
- Mongoose
- Git y GitHub
- Visual Studio Code

## Arquitectura

El proyecto utiliza una arquitectura de tres capas:

- Frontend: interfaz de usuario desarrollada en Angular.
- Backend: API REST desarrollada con Node.js y Express.
- Base de datos: MongoDB mediante Mongoose.

![Diagrama de arquitectura](docs/arquitectura.png)

## Requisitos previos

- Node.js 24
- npm
- MongoDB Community Server
- Git
- Navegador web
- Visual Studio Code (opcional)
- Extension REST Client (opcional)

## Instalacion y ejecucion

### 1. Clonar el repositorio

```bash
git clone https://github.com/afernandez78-max/proyecto-canchas.git
cd proyecto-canchas
```

### 2. Instalar las dependencias del backend

```bash
cd backend
npm install
```

### 3. Configurar las variables de entorno

En PowerShell, ejecutar:

```powershell
Copy-Item .env.ejemplo .env
```

El archivo debe contener:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/proyecto_canchas
FRONTEND_URL=http://localhost:4200
```

Verificar que el servicio de MongoDB este iniciado.

### 4. Cargar los datos de semilla

Desde la carpeta backend:

```bash
node ../datos/semilla.js
```

Este comando elimina los registros existentes de las colecciones del proyecto y carga 10 canchas, 10 clientes y 10 reservas de ejemplo.

### 5. Iniciar el backend

```bash
npm run dev
```

La API estara disponible en:

http://localhost:3000/api

### 6. Instalar e iniciar el frontend

Abrir otra terminal desde la carpeta principal del proyecto.

```bash
cd frontend
npm install
npx ng serve
```

Abrir el navegador en:

http://localhost:4200

## Funcionalidades

- Listado de canchas.
- Filtro por tipo de deporte.
- Registro de canchas.
- Consulta de detalle de canchas.
- Edicion y eliminacion de canchas.
- Listado de reservas.
- Filtro de reservas por estado.
- Registro de reservas.
- Consulta de detalle de reservas.
- Edicion y eliminacion de reservas.
- Estadisticas de reservas.
- Validacion de formularios.
- Manejo de errores.
- Pagina 404.

## Endpoints de la API

| Metodo | Ruta                            | Descripcion              |
| ------ | ------------------------------- | ------------------------ |
| GET    | /api                            | Verificar funcionamiento |
| GET    | /api/canchas                    | Listar canchas           |
| GET    | /api/canchas?tipo=futbol        | Filtrar canchas          |
| GET    | /api/canchas/:id                | Consultar cancha         |
| POST   | /api/canchas                    | Crear cancha             |
| PUT    | /api/canchas/:id                | Actualizar cancha        |
| DELETE | /api/canchas/:id                | Eliminar cancha          |
| GET    | /api/clientes                   | Listar clientes          |
| GET    | /api/reservas                   | Listar reservas          |
| GET    | /api/reservas?estado=confirmada | Filtrar reservas         |
| GET    | /api/reservas/:id               | Consultar reserva        |
| POST   | /api/reservas                   | Crear reserva            |
| PUT    | /api/reservas/:id               | Actualizar reserva       |
| DELETE | /api/reservas/:id               | Eliminar reserva         |
| GET    | /api/estadisticas               | Consultar estadisticas   |

## Codigos de respuesta HTTP

| Codigo | Descripcion                |
| ------ | -------------------------- |
| 200    | Solicitud exitosa          |
| 201    | Registro creado            |
| 204    | Registro eliminado         |
| 400    | Datos invalidos            |
| 404    | Recurso no encontrado      |
| 500    | Error interno del servidor |

## Pruebas de la API

El archivo backend/peticiones.http contiene ejemplos de solicitudes HTTP para comprobar los endpoints.

Se puede utilizar la extension REST Client de Visual Studio Code.

Antes de ejecutar las solicitudes que requieren identificadores, se deben actualizar las variables con los ObjectId obtenidos de la base de datos.

Para las pruebas de actualizacion y eliminacion se recomienda utilizar registros creados especificamente para pruebas.

## Estructura del proyecto

```text
proyecto-canchas/
  frontend/
  backend/
    controllers/
    middleware/
    models/
    routes/
    app.js
    server.js
    .env.ejemplo
    peticiones.http
  datos/
    semilla.js
  docs/
    arquitectura.png
    modelo-datos.md
    Manual_de_usuario.pdf
  .gitignore
  README.md
```

## Documentacion

- Diagrama de arquitectura: docs/arquitectura.png
- Modelo de datos: docs/modelo-datos.md
- Manual de usuario: docs/Manual_de_usuario.pdf

## Uso de inteligencia artificial

Durante el desarrollo del proyecto se utilizo ChatGPT como herramienta de apoyo para consultas tecnicas, orientacion, correccion de errores.

El codigo fue incorporado y probado en el entorno de desarrollo local durante la construccion del proyecto.

## Repositorio

https://github.com/afernandez78-max/proyecto-canchas
