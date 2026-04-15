class Servicio {
    constructor(nombre, precio) {
        if (this.constructor === Servicio) {
            throw new Error("No se puede instanciar una clase abstracta");
        }
        this.nombre = nombre;
        this.precio = precio;
    }

    getDetalles() {
        throw new Error("Método abstracto");
    }
}

module.exports = Servicio;