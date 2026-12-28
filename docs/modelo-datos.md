# Modelo de datos

## Sistema de Reservas de Canchas

El sistema utiliza MongoDB como base de datos no relacional y Mongoose para definir los esquemas, las validaciones y las relaciones entre las colecciones.

## 1. Coleccion Canchas

| Campo     | Tipo     | Validacion                  |
| --------- | -------- | --------------------------- |
| \_id      | ObjectId | Identificador automatico    |
| nombre    | String   | Obligatorio, trim           |
| tipo      | String   | Obligatorio, futbol o tenis |
| precio    | Number   | Obligatorio, minimo 0       |
| createdAt | Date     | Automatico                  |
| updatedAt | Date     | Automatico                  |

## 2. Coleccion Clientes

| Campo     | Tipo     | Validacion               |
| --------- | -------- | ------------------------ |
| \_id      | ObjectId | Identificador automatico |
| nombre    | String   | Obligatorio, trim        |
| telefono  | String   | Obligatorio, trim        |
| createdAt | Date     | Automatico               |
| updatedAt | Date     | Automatico               |

## 3. Coleccion Reservas

| Campo     | Tipo     | Validacion                        |
| --------- | -------- | --------------------------------- |
| \_id      | ObjectId | Identificador automatico          |
| clienteId | ObjectId | Obligatorio, referencia a Cliente |
| canchaId  | ObjectId | Obligatorio, referencia a Cancha  |
| fecha     | String   | Obligatorio                       |
| hora      | String   | Obligatorio                       |
| estado    | String   | pendiente, confirmada o cancelada |
| createdAt | Date     | Automatico                        |
| updatedAt | Date     | Automatico                        |

## 4. Relaciones

- Un cliente puede realizar varias reservas.
- Una cancha puede estar asociada a varias reservas.
- Cada reserva pertenece a un cliente y a una cancha.

## 5. Justificacion del modelo

Se utilizan referencias mediante ObjectId porque los clientes y las canchas pueden estar relacionados con diferentes reservas.

Esta estructura evita duplicar informacion y permite actualizar los datos de una cancha sin modificar individualmente todas sus reservas.

Mongoose permite recuperar la informacion relacionada mediante populate.

## 6. Integridad de los datos

El backend valida que los clientes y las canchas existan antes de registrar una reserva.

No se permite eliminar una cancha que tenga reservas asociadas.

Los esquemas incluyen validaciones de campos obligatorios, tipos de datos y valores permitidos.

## 7. Datos de semilla

El archivo datos/semilla.js permite cargar:

- 10 canchas.
- 10 clientes.
- 10 reservas.

Se incluyen reservas confirmadas, pendientes y canceladas, clientes con varias reservas y canchas sin reservas.

## 8. Estadisticas

El sistema utiliza una agregacion de MongoDB mediante $group para contabilizar las reservas segun su estado.
