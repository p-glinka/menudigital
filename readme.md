# Menú Digital - Sitio Web Gastronómico

Este proyecto es una plataforma web e-commerce diseñada para el sector gastronómico, permitiendo a los clientes visualizar la carta digital, promociones y ponerse en contacto con el comercio.

##  Características
- **Estructura semántica HTML5:** Uso adecuado de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`.
- **Diseño Responsivo:** 
  - Sección de Productos maquetada con **Flexbox**.
  - Sección de Reseñas estructurada con **CSS Grid**.
  - Adaptado a dispositivos móviles, tablets y escritorio mediante Media Queries.
- **Formulario de Contacto:** Integración con Formspree para el procesamiento directo de mensajes.
- **Contenido Multimedia:** Mapa interactivo embebido mediante un `iframe` de Google Maps.
- **Estilos Modernos:** Tipografía `Poppins` de Google Fonts y botones con diseño *pill* estilizado.

# Menú Digital (Menú Digi)

Aplicación web front-end para un catálogo gastronómico interactivo con carrito de compras persistente y envío directo de pedidos por WhatsApp.

## Características principales

- **Catálogo dinámico y carta filtrable:** Renderizado de productos desde un arreglo centralizado en JavaScript (`js/productos.js`), con filtrado por categorías en `pages/menu.html` y vista completa en `pages/tienda.html`.
- **Carrito persistente (`localStorage`):** Almacenamiento local bajo la clave `carritoMenuDigital` para conservar los productos elegidos, sumar unidades y actualizar el contador en la barra de navegación entre páginas.
- **Gestión de pedido y envío por WhatsApp:** Vista dedicada (`pages/carrito.html`) con cálculo automático de subtotales y total, eliminación individual de ítems y generación de mensaje formateado hacia `wa.me` con los datos de entrega.
- **Carrusel de reseñas:** Desplazamiento horizontal responsivo con navegación por botones y soporte táctil (`scroll-snap`).
- **Identidad visual y diseño responsive:** Estética gastronómica en tonos azul (`#1e4d6b`), marrón claro/arena (`#b88b68`, `#eadcc9`) y crema pastel (`#fbf8f4`), adaptada a escritorio, tablet y móvil.

## Estructura del proyecto


├── index.html              # Página principal, productos destacados, banner y carrusel de reseñas
├── pages/
│   ├── menu.html           # Carta digital con filtros por categoría
│   ├── tienda.html         # Catálogo completo de productos
│   ├── carrito.html        # Resumen del pedido y formulario de envío por WhatsApp
│   └── contacto.html       # Formulario de contacto, datos del local y mapa
├── css/
│   └── styles.css          # Estilos globales, paleta de colores, layout y media queries
├── js/
│   ├── productos.js        # Base de datos local de productos
│   ├── carrito.js          # Lógica de localStorage, suma de cantidades y contador
│   ├── app.js              # Renderizado en inicio y control del carrusel de reseñas
│   ├── menu.js             # Renderizado y filtrado por categoría en la carta
│   ├── tienda.js           # Renderizado del catálogo completo
│   └── pedido.js           # Renderizado del carrito, eliminación de ítems y enlace a WhatsApp
├── img/                    # Recursos gráficos (logo, productos, banners y reseñas)
└── README.md               # Documentación del proyecto