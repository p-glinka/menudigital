const CLAVE_CARRITO = "carritoMenuDigital";

function obtenerCarrito() {
    const guardado = localStorage.getItem(CLAVE_CARRITO);
    return guardado ? JSON.parse(guardado) : [];
}

function guardarCarrito(carrito) {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function actualizarContador() {
    const spanContador = document.querySelector("#contador-carrito");
    if (!spanContador) return;

    const carrito = obtenerCarrito();
    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    spanContador.textContent = totalUnidades;
}

function agregarAlCarrito(idProducto) {
    const prodEncontrado = productos.find((item) => item.id === idProducto);
    if (!prodEncontrado) return;

    const carrito = obtenerCarrito();
    const indice = carrito.findIndex((item) => item.id === idProducto);

    if (indice !== -1) {
        carrito[indice].cantidad += 1;
    } else {
        carrito.push({
            id: prodEncontrado.id,
            nombre: prodEncontrado.nombre,
            precio: prodEncontrado.precio,
            imagen: prodEncontrado.imagen,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);
    actualizarContador();
}