const contenedorMenu = document.querySelector("#contenedor-menu");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

function renderizarMenu(lista) {
    if (!contenedorMenu) return;

    contenedorMenu.innerHTML = "";

    lista.forEach((prod) => {
        const card = document.createElement("article");
        card.classList.add("producto");

        card.innerHTML = `
            <img src="../${prod.imagen}" alt="${prod.nombre}">
            <div class="producto-descripcion">
                <span>${prod.categoria}</span>
                <h5>${prod.nombre}</h5>
                <h4>$${prod.precio.toLocaleString("es-AR")}</h4>
            </div>
            <button class="btn-card" data-id="${prod.id}">
                <i class="fas fa-cart-plus"></i> Agregar
            </button>
        `;

        contenedorMenu.appendChild(card);
    });
}

botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
        botonesFiltro.forEach((btn) => btn.classList.remove("active"));
        boton.classList.add("active");

        const categoria = boton.dataset.categoria;
        if (categoria === "Todos") {
            renderizarMenu(productos);
        } else {
            const filtrados = productos.filter((p) => p.categoria === categoria);
            renderizarMenu(filtrados);
        }
    });
});

if (contenedorMenu) {
    contenedorMenu.addEventListener("click", (e) => {
        const boton = e.target.closest(".btn-card");
        if (!boton) return;

        const id = Number(boton.dataset.id);
        agregarAlCarrito(id);
    });
}

renderizarMenu(productos);
actualizarContador();