# Modelo de datos MongoDB

## Sistema de Reservas de Canchas Deportivas

El sistema utiliza cuatro colecciones para almacenar la información
de las canchas, los clientes, las reservas y los pagos.

## 1. Colección canchas

Almacena la información de las canchas disponibles para alquilar.

Ejemplo de documento:

```json
{
  "_id": 1,
  "nombre": "Cancha Norte",
  "tipo": "futbol",
  "precio": 15000
}
```

## 2. Colección clientes

Almacena la información de los clientes que realizan reservas.

Ejemplo de documento:

```json
{
  "_id": 1,
  "nombre": "Carlos Mora",
  "telefono": "88881111"
}
```

## 3. Colección reservas

Almacena las reservas realizadas por los clientes.

Ejemplo de documento:

```json
{
  "_id": 1,
  "clienteId": 1,
  "canchaId": 1,
  "fecha": "2026-12-20",
  "hora": "10:00",
  "estado": "confirmada"
}
```

## 4. Colección pagos

Almacena los pagos asociados a las reservas.

Ejemplo de documento:

```json
{
  "_id": 1,
  "reservaId": 1,
  "monto": 15000
}
```

## Relaciones entre colecciones

| Colecciones         | Tipo de relación | Justificación                                                                |
| ------------------- | ---------------- | ---------------------------------------------------------------------------- |
| Clientes y reservas | Referencia       | Un cliente puede realizar varias reservas sin duplicar sus datos personales. |
| Canchas y reservas  | Referencia       | Una cancha puede estar asociada a diferentes reservas en distintos horarios. |
| Reservas y pagos    | Referencia       | Permite consultar y administrar los pagos de manera independiente.           |

## Justificación del modelo

Se utilizan referencias entre las colecciones para evitar la
duplicación de información y facilitar la actualización de los datos.

Cada colección cuenta con un identificador único que permite
relacionar los documentos correspondientes.
