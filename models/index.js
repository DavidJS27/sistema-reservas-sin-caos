const Usuario = require("./models/Usuario");
const Habitacion = require("./models/Habitacion");
const Reserva = require("./models/Reserva");

const user = new Usuario(1, "Gustavo", "gus@gmail.com");
const habitacion = new Habitacion("Suite", 200, 101, "Lujo");

const reserva = new Reserva("2026-04-03", user, habitacion);

console.log(reserva);