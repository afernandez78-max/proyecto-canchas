Sistema de Reservas de Canchas Deportivas

Estudiante

[Adriana Fernández Bonilla]

## Descripción

Este proyecto consiste en un sistema para administrar las reservas de canchas deportivas. Permite organizar la información de las canchas, los clientes, las reservas y los pagos.

El proyecto incluye un prototipo de lógica desarrollado en TypeScript y una estructura inicial de Angular.

## Ejecutar el prototipo TypeScript

Abrir una terminal y ejecutar:

```bash
cd prototipo-ts
npm install
npm run build
npm start
```

## Ejecutar Angular

Desde la carpeta principal del proyecto, abrir otra terminal y ejecutar:

```bash
cd frontend
npm install
ng serve
```

Abrir en el navegador:

http://localhost:4200/

## Avance 2

En este avance se implementó la navegación entre páginas y el
registro, consulta, edición y eliminación de canchas deportivas
mediante Angular y json-server.

## Ejecutar json-server

Desde la carpeta principal del proyecto, abrir una terminal y ejecutar:

```bash
cd frontend
npm install
npx json-server --watch db.json --port 3000
```

La API estará disponible en:

http://localhost:3000/canchas

Mantener esta terminal abierta y ejecutar Angular en otra terminal.

## Modelo de datos MongoDB

El modelo de datos se encuentra en:

- docs/modelo-datos.md
- datos/semilla.js

El modelo contiene cuatro colecciones: canchas, clientes,
reservas y pagos.

Para cargar los datos de prueba, iniciar el servidor de MongoDB
y ejecutar desde la carpeta principal del proyecto:

```bash
mongosh --file datos/semilla.js
```

Ejecutar la semilla sobre una base de datos vacía.
El script inserta cinco documentos por colección.

## Compilación del proyecto

Desde la carpeta frontend, ejecutar:

```bash
ng build
```
