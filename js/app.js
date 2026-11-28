const contenedorProductos = document.querySelector(".productos-container");

function mostrarProductos() {
    if (!contenedorProductos) return;

    contenedorProductos.innerHTML = "";

    productos.forEach((prod) => {
        const card = document.createElement("article");
        card.classList.add("producto");

        card.innerHTML = `
            <img src="${prod.imagen}" alt="${prod.nombre}">
            <div class="producto-descripcion">
                <span>${prod.categoria}</span>
                <h5>${prod.nombre}</h5>
                <h4>$${prod.precio.toLocaleString("es-AR")}</h4>
            </div>
            <button class="btn-card" data-id="${prod.id}">
                <i class="fas fa-cart-plus"></i> Agregar
            </button>
        `;

        contenedorProductos.appendChild(card);
    });
}

if (contenedorProductos) {
    contenedorProductos.addEventListener("click", (e) => {
        const boton = e.target.closest(".btn-card");
        if (!boton) return;

        const id = Number(boton.dataset.id);
        agregarAlCarrito(id);
    });
}

mostrarProductos();
actualizarContador();