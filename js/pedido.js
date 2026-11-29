const TELEFONO_LOCAL = "5491127012871"; 
const listaCarrito = document.querySelector("#lista-carrito");
const totalCarrito = document.querySelector("#total-carrito");
const formPedido = document.querySelector("#form-pedido");

function eliminarDelCarrito(idProducto) {
    const carritoActual = obtenerCarrito().filter((item) => item.id !== idProducto);
    guardarCarrito(carritoActual);
    actualizarContador();
    renderizarCarrito();
}

function renderizarCarrito() {
    if (!listaCarrito || !totalCarrito) return;

    const carrito = obtenerCarrito();
    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        listaCarrito.innerHTML = "<p>Todavía no agregaste productos al carrito.</p>";
        totalCarrito.textContent = "Total: $0";
        return;
    }

    let sumaTotal = 0;

    carrito.forEach((item) => {
        const subtotal = item.precio * item.cantidad;
        sumaTotal += subtotal;

        const fila = document.createElement("div");
        fila.classList.add("item-carrito");
        fila.innerHTML = `
            <p><strong>${item.nombre}</strong> x${item.cantidad} — $${subtotal.toLocaleString("es-AR")}</p>
            <button type="button" class="btn-eliminar" data-id="${item.id}">Quitar</button>
        `;
        listaCarrito.appendChild(fila);
    });

    totalCarrito.textContent = `Total: $${sumaTotal.toLocaleString("es-AR")}`;
}

if (listaCarrito) {
    listaCarrito.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-eliminar")) {
            const id = Number(e.target.dataset.id);
            eliminarDelCarrito(id);
        }
    });
}

if (formPedido) {
    formPedido.addEventListener("submit", (e) => {
        e.preventDefault();

        const carrito = obtenerCarrito();
        if (carrito.length === 0) {
            alert("El carrito está vacío.");
            return;
        }

        const nombre = document.querySelector("#cliente-nombre").value.trim();
        const direccion = document.querySelector("#cliente-direccion").value.trim();
        const notas = document.querySelector("#cliente-notas").value.trim();

        let total = 0;
        const detalleProductos = carrito.map((item) => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            return `- ${item.cantidad}x ${item.nombre} ($${subtotal.toLocaleString("es-AR")})`;
        }).join("\n");

        let mensaje = `Hola! Quiero hacer un pedido:\n\n${detalleProductos}\n\nTotal: $${total.toLocaleString("es-AR")}\nNombre: ${nombre}\nDirección: ${direccion}`;
        if (notas) {
            mensaje += `\nAclaraciones: ${notas}`;
        }

        const urlWhatsApp = `https://wa.me/${TELEFONO_LOCAL}?text=${encodeURIComponent(mensaje)}`;
        window.open(urlWhatsApp, "_blank");
    });
}

actualizarContador();
renderizarCarrito();