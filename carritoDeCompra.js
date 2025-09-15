let carrito = [];
let pregunta = prompt("Carrito de frutas!. \n Agrega la fruta que tu gustes");

carrito.push(pregunta);

let continuar = prompt("¿Quieres agregar otra fruta?");

while (true){
    if (continuar.toLowerCase() === "si") {
        let nuevaFruta = prompt ("Agrega otra fruta: ");
        carrito.push(nuevaFruta);
    } else if (continuar.toLowerCase() === "no") {
        break; 
    } else {
        alert ("Error, solo responde con 'Si' o 'No'");
    }
    continuar = prompt("¿Quieres agregar otra fruta?");
}

console.log("Tu carrito de frutas contiene: ", carrito);