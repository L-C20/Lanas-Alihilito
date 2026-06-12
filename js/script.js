const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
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
    const message = formData.get("message");

    const phone = "5492616180270";

    const whatsappMessage = `
Hola Alihilito, quiero hacer una consulta por Lanas.

Nombre: ${name}
Consulta: ${topic}
Mensaje: ${message}
    `;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank");

    formMessage.textContent = "Te estamos llevando a WhatsApp para enviar tu consulta.";
    contactForm.reset();
  });
}
