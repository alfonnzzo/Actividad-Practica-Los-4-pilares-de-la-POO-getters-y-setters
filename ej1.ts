class Producto {
    nombre: string;
    precio: number;
    categoria: string;
    stock: number

    constructor(nombre: string, precio: number, categoria: string, stock: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock
    }

    describir(): string {
        return `${this.nombre}, ${this.precio}, ${this.categoria}, ${this.stock}`
    }

    hayStock(cantidad: number): boolean {
        return this.stock>= cantidad;
    }

    venderUnidades(cantidad: number): void {
        if (this.hayStock(cantidad)) {
            this.stock -= cantidad;
        } else console.log('no hay nada')
    }
    
    aplicarDescuento(porcentaje: number): number {
        return this.precio - (this.precio * porcentaje / 100);
    }
}

const producto1 = new Producto("Teclado", 10000, "electronica", 5);
const producto2 = new Producto("Arroz", 1500, "almacen", 20);

console.log(producto1.describir());
console.log(producto1.hayStock(3));
producto1.venderUnidades(3);
console.log(producto1.describir());
console.log(producto1.aplicarDescuento(20));

console.log(producto2.describir());
console.log(producto2.hayStock(50));
producto2.venderUnidades(50);
console.log(producto2.describir());