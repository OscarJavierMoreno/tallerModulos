class Producto
{
    constructor(nombre, precio, categoria)
    {
        this.nombre = nombre;
        this.precio = precio; //Precio base (sin IVA)
        this.categoria = categoria;
    }

    //Calcula el precio con IVA del 19%
    calcularTotal()
    {
        return this.precio * 1.19;
    }

    //Retorna el precio con descuento aplicado (sin modificar el precio original)
    aplicarDescuento(porcentaje)
    {
        let descuento = this.precio * (porcentaje / 100);
        let resultado = this.precio - descuento;
        
        return resultado.toFixed(2); //NO modifica el original
    }

    //Resumen básico
    resumen()
    {
        return `
        Producto: ${this.nombre}
        Categoría: ${this.categoria}
        Precio base: $ ${this.precio}`;
    }

    //Texto que se mostraría en la tienda (con IVA)
    tarjeta()
    {
        let precioConIva = this.calcularTotal();

        return `🛒 ${this.nombre} (${this.categoria}) - Precio: $${precioConIva.toFixed(2)} (IVA incluido)`;
    }
}

class ProductoDigital extends Producto
{
    constructor(nombre, precio, licencia)
    {
        super(nombre, precio, "Digital"); //Categoría siempre es "Digital"
        this.licencia = licencia;
    }

    //Sobrescribe calcularTotal() porque los productos digitales NO pagan IVA en Colombia
    calcularTotal()
    {
        return this.precio; //Sin IVA
    }

    //Sobrescribe tarjeta() para incluir la licencia
    tarjeta()
    {
        let precioFinal = this.calcularTotal();

        return `📱 ${this.nombre} (Digital - Licencia ${this.licencia}) - Precio: $${precioFinal.toFixed(2)}`;
    }
}

//Exportamos ambas clases
module.exports = { Producto, ProductoDigital };


// === PRACTICA ===

//CHECKPOINT 4
// const digital = new ProductoDigital("Curso JS Aavanzado", 100, "de por vida");

// console.log("\n--- Producto digital ---");
// console.log(`Total producto (Sin IVA): ${digital.calcularTotal()}`); 

//Sin IVA
// console.log(digital.tarjeta());