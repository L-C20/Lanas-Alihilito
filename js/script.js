const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formMessage.textContent = "Revisa los campos para poder enviarnos tu consulta.";
      return;
    }

    const formData = new FormData(contactForm);

    const name = formData.get("name");
    const topic = formData.get("topic");
    const lana = formData.get("lana");
    const message = formData.get("message");

    const phone = "5492616180270";

    let whatsappMessage = `
Hola Alihilito.

Nombre: ${name}
`;

if (topic === "catalogo") {
  whatsappMessage += `
Consulta por catálogo
Lana elegida: ${lana}
`;
} else if (topic === "combos") {
  whatsappMessage += `
Consulta por combos
`;
} else {
  whatsappMessage += `
Pedido personalizado
`;
}

whatsappMessage += `

Mensaje:
${message}
`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank");

    formMessage.textContent = "Te estamos llevando a WhatsApp para enviar tu consulta.";
    contactForm.reset();
  });
}
// Consultas de combos por WhatsApp
document.querySelectorAll(".consultar-combo").forEach((boton) => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();

    const tarjeta = boton.closest(".combo-card");

    const nombre = tarjeta.querySelector("h2").textContent;
    const precio = tarjeta.querySelector("strong").textContent;

    const telefono = "5492616180270";

    const mensaje =
      `Hola Alihilito, quiero consultar por el ${nombre}. ` +
      `Vi que tiene un valor de ${precio}.`;

    window.open(
      `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
      "_blank"
    );
  });
});

const topicSelect = document.getElementById("topic");
const catalogoOptions = document.getElementById("catalogo-options");

if (topicSelect && catalogoOptions) {
  topicSelect.addEventListener("change", () => {
    if (topicSelect.value === "catalogo") {
      catalogoOptions.style.display = "block";
    } else {
      catalogoOptions.style.display = "none";
    }
  });
}
// =======================
// CARRITO DE COMPRAS
// =======================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

document.querySelectorAll(".agregar-carrito").forEach(boton => {

    boton.addEventListener("click", () => {

        const tarjeta = boton.closest(".product-card");

        const nombre = tarjeta.querySelector("h2").textContent;
        const precio = parseFloat(boton.dataset.precio);
        const imagen = tarjeta.querySelector("img").src;
        const cantidad = Number(
            tarjeta.querySelector(".contador").textContent
        );

        const existente = carrito.find(p => p.nombre === nombre);

        if (existente) {

            existente.cantidad += cantidad;

        } else {

            carrito.push({
                nombre,
                precio,
                imagen,
                cantidad
            });

        }

        localStorage.setItem(
            "carrito",
            JSON.stringify(carrito)
        );

        tarjeta.querySelector(".contador").textContent = 1;
    });

});
//===========================
// CONTADOR DEL CATÁLOGO
//===========================

function sumarCatalogo(boton){

    const contador = boton.parentElement.querySelector(".contador");

    contador.textContent = Number(contador.textContent) + 1;

}

function restarCatalogo(boton){

    const contador = boton.parentElement.querySelector(".contador");

    let cantidad = Number(contador.textContent);

    if(cantidad > 1){

        contador.textContent = cantidad - 1;

    }

}
const numeroWhatsApp = "5492616409802"; 

document.querySelectorAll(".consultar").forEach(boton => {
    boton.addEventListener("click", function(e) {

        e.preventDefault();

        const producto = this.dataset.producto;

        const mensaje = encodeURIComponent(
            `¡Hola! Me interesa el siguiente producto: ${producto}. ¿Podrías brindarme más información?`
        );

        window.open(
            `https://wa.me/${numeroWhatsApp}?text=${mensaje}`,
            "_blank"
        );

    });
});