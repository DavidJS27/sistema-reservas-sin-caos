class Reserva {
    constructor(fecha, cliente, servicio) {
        this.fecha = fecha;
        this.cliente = cliente;
        this.servicio = servicio;
        this.estado = "Activa";
    }

    cancelarReserva() {
        this.estado = "Cancelada";
    }
}

module.exports = Reserva;