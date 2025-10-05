const precio = 400000
const stock = 10
let cantidad = 1;
let total = precio * cantidad;


const precioSpan = document.querySelector(".precio");
const unidadesSpan = document.querySelector("#unidades")
const totalSpan = document.querySelector("#total")
const btnIncrementar = document.querySelector("#aumentar");
const btnDecrementar = document.querySelector("#disminuir");

precioSpan.innerHTML = precio;
unidadesSpan.innerHTML = cantidad;
totalSpan.innerHTML = total;

//eventos
btnIncrementar.addEventListener("click", () => {
    if (cantidad == stock) return;
    cantidad = cantidad + 1;
    unidadesSpan.innerHTML = cantidad;
    total = precio * cantidad;
    totalSpan.innerHTML = total;
})

btnDecrementar.addEventListener("click", () => {
    if (cantidad == 0) return;
    cantidad = cantidad - 1;
    unidadesSpan.innerHTML = cantidad;
    total = precio * cantidad;
    totalSpan.innerHTML = total;
})