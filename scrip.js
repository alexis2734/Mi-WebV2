emailjs.init("6vWFQh5IUKUSC_aOI");

// ===== MODO OSCURO / CLARO =====
const modoOscuroBtn = document.getElementById("modoOscuroBtn");
let modo = localStorage.getItem("modoOscuro");
if (modo === null) { modo = "true"; localStorage.setItem("modoOscuro", modo); }

function aplicarModo(modo) {
  if (modo === "true") { document.body.classList.add("dark-mode"); document.body.classList.remove("light-mode"); modoOscuroBtn.textContent = "🌞"; }
  else { document.body.classList.add("light-mode"); document.body.classList.remove("dark-mode"); modoOscuroBtn.textContent = "🌙"; }
}
aplicarModo(modo);
modoOscuroBtn.addEventListener("click", () => {
  const esOscuro = document.body.classList.contains("dark-mode");
  if (esOscuro) { document.body.classList.remove("dark-mode"); document.body.classList.add("light-mode"); modoOscuroBtn.textContent = "🌙"; localStorage.setItem("modoOscuro", "false"); }
  else { document.body.classList.add("dark-mode"); document.body.classList.remove("light-mode"); modoOscuroBtn.textContent = "🌞"; localStorage.setItem("modoOscuro", "true"); }
});

// ===== FORMULARIO =====
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    formMessage.textContent = "Enviando mensaje...";
    formMessage.style.color = "#ff9800";
    emailjs.sendForm("service_1dy1tax", "template_3qd7t4g", this)
      .then(() => { formMessage.textContent = "¡Gracias! Te responderé pronto 😊"; formMessage.style.color = "#4caf50"; form.reset(); },
            (err) => { formMessage.textContent = "Error al enviar, intenta de nuevo 😢"; formMessage.style.color = "#ff4c4c"; console.error(err); });
  });
}

// ===== ANIMACIONES =====
const faders = document.querySelectorAll(".fade-in");
const appearOptions = { threshold: 0.3 };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => { if(!entry.isIntersecting) return; entry.target.classList.add("visible"); observer.unobserve(entry.target); });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

// ===== SCROLL SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener("click", function(e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute("href"));
    if(destino){ destino.scrollIntoView({behavior:"smooth", block:"start"}); }
  });
});

// ===== MENU MOVIL =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", ()=>{ navLinks.classList.toggle("show"); });
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", ()=>{ navLinks.classList.remove("show"); }));
