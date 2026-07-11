let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedor = document.getElementById("cart-items");
const cantidadProductos = document.getElementById("cantidad-productos");
const totalCarrito = document.getElementById("total-carrito");
const botonVaciar = document.getElementById("vaciar-carrito");

function mostrarCarrito() {

    contenedor.innerHTML = "";

    let total = 0;
    let cantidad = 0;

    carrito.forEach((producto, index) => {

        total += producto.precio * producto.cantidad;
        cantidad += producto.cantidad;

        contenedor.innerHTML += `
        <article class="cart-item">

            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="item-info">
                <h3>${producto.nombre}</h3>
                <p>$${producto.precio}</p>
            </div>

            <div class="item-quantity">

                <button onclick="restar(${index})">-</button>

                <span>${producto.cantidad}</span>

                <button onclick="sumar(${index})">+</button>

            </div>

            <div class="item-subtotal">
                $${producto.precio * producto.cantidad}
            </div>

            <button class="remove-btn" onclick="eliminar(${index})">
                Eliminar
            </button>

        </article>
        `;
    });

    cantidadProductos.textContent = cantidad;
    totalCarrito.textContent = "$" + total;

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function sumar(index){

    carrito[index].cantidad++;

    mostrarCarrito();

}

function restar(index){

    if(carrito[index].cantidad > 1){

        carrito[index].cantidad--;

    }else{

        carrito.splice(index,1);

    }

    mostrarCarrito();

}

function eliminar(index){

    carrito.splice(index,1);

    mostrarCarrito();

}

botonVaciar.addEventListener("click",()=>{

    carrito=[];

    mostrarCarrito();

});

mostrarCarrito();