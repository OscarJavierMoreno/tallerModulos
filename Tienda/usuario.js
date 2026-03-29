class Usuario
{
    constructor(nombre, email, rol = "cliente")
    {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true; //Siempre inicia en true
    }

    saludo()
    {
        return `Hola, soy ${this.nombre} y mi rol es ${this.rol}.`;
    }

    desactivar()
    {
        this.activo = false;
        return `La cuenta de ${this.nombre} ha sido desactivada.`;
    }

    resumen()
    {
        let estado = this.activo ? "activa" : "inactiva";

        return `
        Nombre: ${this.nombre}
        Email: ${this.email}
        Rol: ${this.rol}
        Estado: ${estado}`;
    }
}

class UsuarioVIP extends Usuario
{
    constructor(nombre, email, membresia)
    {
        super(nombre, email, "cliente VIP"); //Rol siempre es "cliente VIP"
        this.membresia = membresia;
    }

    // Sobreescribiendo saludo()
    saludo()
    {
        return `¡Hola! Soy ${this.nombre}, 
        miembro ${this.membresia} (cliente VIP).`;
    }

    beneficios()
    {
        return `Beneficios de membresía ${this.membresia}: descuentos exclusivos, envíos gratis y soporte prioritario.`;
    }
}

//Funcion para imprimir los datos
function printData(user)
{
    console.log(user.saludo());
    console.log(user.resumen());
}

// Exportamos ambas clases
module.exports = { Usuario, UsuarioVIP };


// === PRACTICA ===
//CHECKPOINT 1: Dos usuarios normales con roles distintos
// const usuario1 = new Usuario("Carlos Gómez", "carlos@email.com", "admin");
// const usuario2 = new Usuario("María López", "maria@email.com");

// CHECKPOINT 2: UsuarioVIP
// const vip = new UsuarioVIP("Ana Martínez", "ana@email.com", "Platinum");


//-----------------------------------------------------------
//IMPRIMIENDO RESULTADOS PARTE 1
// console.log("\n=== PARTE 1 - USUARIOS ===\n");
// printData(usuario1);

// console.log("-----------------------------------------------");

// printData(usuario2);
// console.log("\n");

// console.log("-----------------------------------------------");

// printData(vip);
// console.log(vip.beneficios());

// console.log("\nDesactivando cuenta VIP...");
// console.log(vip.desactivar());
//console.log(vip.resumen());   //Debe mostrar "inactiva"


//CHECKPOINT 3
// const producto1 = new Producto("Laptop", 2000, "Tecnología");
// const producto2 = new Producto("Silla", 300, "Hogar");

//IMPRIMIENDO RESULTADOS PARTE 2
// console.log("\n\n=== PARTE 2 - PRODUCTOS ===\n");
// console.log(producto1.tarjeta());
// console.log(producto2.tarjeta());

// console.log("\n--- Aplicando descuento al producto 1 ---");
// let precioConDescuento = producto1.aplicarDescuento(15);
// console.log(`Precio con 15% descuento: $${precioConDescuento}`);
// console.log(`Precio original (sin cambiar): $${producto1.precio}`);

