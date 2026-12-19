db = db.getSiblingDB("reservas_canchas");

db.canchas.insertMany([
  { _id: 1, nombre: "Cancha Norte", tipo: "futbol", precio: 15000 },
  { _id: 2, nombre: "Cancha Sur", tipo: "futbol", precio: 12000 },
  { _id: 3, nombre: "Cancha Central", tipo: "tenis", precio: 10000 },
  { _id: 4, nombre: "Cancha Este", tipo: "tenis", precio: 18000 },
  { _id: 5, nombre: "Cancha Oeste", tipo: "futbol", precio: 14000 }
]);

db.clientes.insertMany([
  { _id: 1, nombre: "Carlos Mora", telefono: "88881111" },
  { _id: 2, nombre: "Maria Lopez", telefono: "88882222" },
  { _id: 3, nombre: "Jose Vargas", telefono: "88883333" },
  { _id: 4, nombre: "Ana Rodriguez", telefono: "88884444" },
  { _id: 5, nombre: "Luis Castro", telefono: "88885555" }
]);

db.reservas.insertMany([
  { _id: 1, clienteId: 1, canchaId: 1, fecha: "2026-12-20", hora: "10:00", estado: "confirmada" },
  { _id: 2, clienteId: 2, canchaId: 2, fecha: "2026-12-20", hora: "11:00", estado: "confirmada" },
  { _id: 3, clienteId: 3, canchaId: 3, fecha: "2026-12-21", hora: "14:00", estado: "confirmada" },
  { _id: 4, clienteId: 4, canchaId: 4, fecha: "2026-12-22", hora: "15:00", estado: "confirmada" },
  { _id: 5, clienteId: 5, canchaId: 5, fecha: "2026-12-23", hora: "16:00", estado: "confirmada" }
]);

db.pagos.insertMany([
  { _id: 1, reservaId: 1, monto: 15000 },
  { _id: 2, reservaId: 2, monto: 12000 },
  { _id: 3, reservaId: 3, monto: 10000 },
  { _id: 4, reservaId: 4, monto: 18000 },
  { _id: 5, reservaId: 5, monto: 14000 }
]);

print("Datos registrados correctamente");
print("Canchas: " + db.canchas.countDocuments());
print("Clientes: " + db.clientes.countDocuments());
print("Reservas: " + db.reservas.countDocuments());
print("Pagos: " + db.pagos.countDocuments());