const Servicio = require("./Servicio");

class Habitacion extends Servicio {
    constructor(nombre, precio, numero, tipo) {
        super(nombre, precio);
        this.numero = numero;
        this.tipo = tipo;
    }

    getDetalles() {
        return `Habitación ${this.numero} - ${this.tipo}`;
    }
}

module.exports = Habitacion;