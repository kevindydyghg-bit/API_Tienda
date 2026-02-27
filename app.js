const apiPlataforma = 'https://fakestoreapi.com/products?limit=12';

const gridProductos = document.getElementById('gridProductos');

function cargarCatalogo() {

    fetch(apiPlataforma)
        .then(respuesta => respuesta.json())
        .then(productos => {

            gridProductos.innerHTML = '';

            productos.forEach(producto => {

                const tarjeta = document.createElement('div');
                tarjeta.className = 'tarjeta-producto';

                const tituloCorto = producto.title.length > 30 
                    ? producto.title.substring(0, 30) + '...' 
                    : producto.title;

                tarjeta.innerHTML = `
                    <img src="${producto.image}" alt="${tituloCorto}">
                    <p class="categoria">${producto.category}</p>
                    <h3>${tituloCorto}</h3>
                    <p class="precio">$${producto.price}</p>
                    <button class="btn-comprar" onclick="agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
                `;

                gridProductos.appendChild(tarjeta);
            });
        })
        .catch(error => {
            console.error("Error al conectar con la plataforma:", error);
            gridProductos.innerHTML = '<p class="mensaje-carga">Error al cargar el catálogo de la tienda.</p>';
        });
}

// Función simulada para el botón
function agregarAlCarrito(idProducto) {
    alert(`¡Producto con ID ${idProducto} agregado al carrito simulado!`);
}

// Iniciar la carga al abrir la página
document.addEventListener('DOMContentLoaded', cargarCatalogo);