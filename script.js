const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const whatsappNumber = "50766153000";
const whatsappButtons = document.querySelectorAll("[data-whatsapp]");

whatsappButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const promotion = button.getAttribute("data-whatsapp");
    const text = encodeURIComponent(`Hola, estoy interesado en la promoción: ${promotion}. ¿Me pueden ayudar?`);
    window.open(`https://api.whatsapp.com/send?l=es&phone=${whatsappNumber}&text=${text}`, "_blank");
  });
});

const contactForm = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  event.stopPropagation();

  if (contactForm.checkValidity()) {
    formAlert.classList.remove("d-none");
    downloadPromotionPdf();
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  } else {
    formAlert.classList.add("d-none");
    contactForm.classList.add("was-validated");
  }
});

function getFormValue(id) {
  return document.getElementById(id).value.trim();
}

function downloadPromotionPdf() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const name = getFormValue("name");
  const cedula = getFormValue("cedula");
  const phone = getFormValue("phone");
  const email = getFormValue("email");
  const service = getFormValue("service");
  const message = getFormValue("message");
  const date = new Date().toLocaleDateString("es-PA");
  const code = `TIGO-${Date.now().toString().slice(-6)}`;

  doc.setFillColor(0, 87, 200);
  doc.rect(0, 0, 210, 34, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Cupón promocional Tigo Panamá", 14, 20);

  doc.setTextColor(11, 23, 54);
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(`Código: ${code}`, 14, 48);
  doc.text(`Fecha: ${date}`, 14, 56);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Datos del cliente", 14, 74);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Nombre: ${name}`, 14, 86);
  doc.text(`Cédula: ${cedula}`, 14, 94);
  doc.text(`Teléfono: ${phone}`, 14, 102);
  doc.text(`Correo: ${email}`, 14, 110);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Promoción solicitada", 14, 130);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(service, 14, 142);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Mensaje", 14, 162);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  const splitMessage = doc.splitTextToSize(message, 180);
  doc.text(splitMessage, 14, 174);

  doc.setDrawColor(0, 87, 200);
  doc.roundedRect(14, 230, 182, 32, 3, 3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Instrucciones", 20, 243);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Presenta este comprobante en una sucursal Tigo cercana. La activación está sujeta a disponibilidad,", 20, 252);
  doc.text("cobertura, requisitos comerciales y validación final del asesor.", 20, 258);

  doc.save(`cupon-tigo-${code}.pdf`);
}

const floatingChatbot = document.getElementById("floatingChatbot");
const chatToggle = document.getElementById("chatToggle");
const chatClose = document.getElementById("chatClose");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const faqButtons = document.querySelectorAll("[data-question]");
const openChatButtons = document.querySelectorAll("[data-open-chat]");

function openChat() {
  floatingChatbot.classList.add("is-open");
  window.setTimeout(() => chatInput.focus(), 100);
}

function closeChat() {
  floatingChatbot.classList.remove("is-open");
}

chatToggle.addEventListener("click", openChat);
chatClose.addEventListener("click", closeChat);
openChatButtons.forEach((button) => button.addEventListener("click", openChat));

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.getAttribute("data-question");
    sendChatMessage(question);
  });
});

const botReplies = [
  {
    keywords: ["full", "todo incluido", "59"],
    reply: "Full Tigo combina móvil, internet y TV. En la página aparece como promoción desde B/.59 e incluye internet 500 megas, TV, postpago y beneficios sujetos a disponibilidad."
  },
  {
    keywords: ["internet", "500", "megas", "hogar"],
    reply: "El plan de Internet 500 megas está orientado al hogar. Puedes cotizarlo desde el formulario o pedirlo por WhatsApp si deseas validar cobertura."
  },
  {
    keywords: ["postpago", "portabilidad", "24", "ilimitado"],
    reply: "El postpago ilimitado aparece desde B/.24. Incluye data ilimitada, minutos a Tigo, 5 GB para compartir y beneficios sujetos a evaluación."
  },
  {
    keywords: ["celular", "celulares", "equipo", "35", "38", "47"],
    reply: "Hay opciones de celular + postpago desde B/.35, B/.38 y B/.47. En la sección de celulares puedes ver modelos destacados y luego cotizar."
  },
  {
    keywords: ["cupón", "cupon", "pdf", "descargar", "formulario"],
    reply: "Para descargar el PDF, completa el formulario de contacto, selecciona una promoción y presiona 'Validar y descargar PDF'. El archivo se genera automáticamente."
  },
  {
    keywords: ["sucursal", "sucursales", "local", "locales", "mapa", "cerca"],
    reply: "En la sección Sucursales hay un mapa de Google con búsqueda de locales Tigo cerca de Ciudad de Panamá. También puedes abrirlo en Google Maps para ver rutas."
  },
  {
    keywords: ["whatsapp", "contactar", "asesor", "teléfono", "telefono"],
    reply: "Puedes contactar por WhatsApp usando los botones verdes de cada promoción o el icono de WhatsApp en la sección de contacto."
  },
  {
    keywords: ["requisito", "requisitos", "cedula", "cédula", "activar", "retirar"],
    reply: "Para activar o retirar una promoción, lleva tu cédula y el cupón PDF a una sucursal. La aprobación depende de disponibilidad, cobertura y validación comercial."
  },
  {
    keywords: ["promoción", "promocion", "descuento", "beneficio", "promo"],
    reply: "La sección Promociones muestra beneficios destacados. Puedes elegir una promoción en el formulario y descargar tu comprobante para presentarlo en sucursal."
  }
];

function appendMessage(text, type) {
  const message = document.createElement("div");
  message.className = type === "user" ? "user-message" : "bot-message";
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(input) {
  const normalized = input.toLowerCase();
  const match = botReplies.find((item) =>
    item.keywords.some((keyword) => normalized.includes(keyword))
  );

  return match
    ? match.reply
    : "Puedo ayudarte con Full Tigo, internet, postpago, celulares, promociones, sucursales, WhatsApp o descarga del cupón PDF. Elige una pregunta frecuente o dime qué necesitas.";
}

function sendChatMessage(text) {
  const userText = text.trim();

  if (!userText) {
    return;
  }

  openChat();
  appendMessage(userText, "user");

  window.setTimeout(() => {
    appendMessage(getBotReply(userText), "bot");
  }, 360);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendChatMessage(chatInput.value);
  chatInput.value = "";
});
