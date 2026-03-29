//Llamando las clases y las funciones del archivo usuario.js
const { Usuario, UsuarioVIP } = require('./usuario.js');

//Llamando las clases y las funciones del archivo producto.js
const { Producto, ProductoDigital } = require('./producto.js');

//-----------------------------------------------------------
console.log("=== TIENDA ONLINE - SISTEMA COMPLETO ===\n");

// 1. Tres usuarios
const clienteRegular = new Usuario("Gumercindo Pérez", "gumercindo@email.com", "cliente");
const administrador = new Usuario("Leovigildo Ruiz", "leovigildo@email.com", "admin");
const vip = new UsuarioVIP("Antulio Mendoza", "antulio@email.com", "Gold");

//----------------------------------------------------------------
// 2. Cuatro productos
const prodFisico1 = new Producto("Camiseta Adidas", 45000, "Ropa");
const prodFisico2 = new Producto("Laptop Lenovo", 1850000, "Electrónica");
const prodDigital1 = new ProductoDigital("Curso JavaScript Avanzado", 89000, "de por vida");
const prodDigital2 = new ProductoDigital("Plantilla UI/UX Figma", 45000, "anual");

//----------------------------------------------------------------
// 3. Desactivamos un usuario
console.log("\nDesactivando cuenta del administrador...");
console.log(administrador.desactivar());
console.log(administrador.resumen());

console.log("\n" + vip.saludo());
console.log(vip.resumen());
console.log(vip.beneficios());

//----------------------------------------------------------------
// 4. Descuento del 20% a un producto físico
console.log("\n--- Aplicando 20% de descuento a la Laptop ---");
const precioConDescuento = prodFisico2.aplicarDescuento(20);
console.log(`Precio con 20% descuento: $${precioConDescuento}`);
console.log(`Precio original (sin modificar): $${prodFisico2.precio}`);

//----------------------------------------------------------------
// 5. Tarjeta de todos los productos
console.log("\n=== PRODUCTOS ===");
console.log(prodFisico1.tarjeta());
console.log(prodFisico2.tarjeta());
console.log(prodDigital1.tarjeta());
console.log(prodDigital2.tarjeta());

//----------------------------------------------------------------
// 6. Resumen de todos los usuarios
console.log("\n=== RESUMEN DE USUARIOS ===");
console.log(clienteRegular.resumen());
console.log(administrador.resumen());
console.log(vip.resumen());