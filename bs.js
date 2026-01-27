/* =========================
   WHATSAPP FLOTANTE
========================= */

// Crear botón flotante
const whatsappBtn = document.createElement("a");
whatsappBtn.href = "https://wa.me/5492612423824";
whatsappBtn.target = "_blank";
whatsappBtn.className = "whatsapp-float";
whatsappBtn.innerText = "💬";

// Agregar al body
document.body.appendChild(whatsappBtn);

// Mostrar solo después de scrollear
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    whatsappBtn.classList.add("visible");
  } else {
    whatsappBtn.classList.remove("visible");
  }
});


/* =========================
   SCROLL SUAVE
========================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");

    if (targetId.length > 1) {
      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  });
});
