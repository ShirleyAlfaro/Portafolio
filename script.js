console.log("Interactividad lista.");

/* ===== Overlay de bienvenida ===== */
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("welcome");
  const enterBtn = document.getElementById("welcome-enter");

  if (enterBtn && overlay) {
    enterBtn.addEventListener("click", () => {
      overlay.classList.add("welcome-hide");
      setTimeout(() => overlay.remove(), 260);
    });
  }

  // Cierre automático a los 4 segundos
  setTimeout(() => {
    if (overlay) {
      overlay.classList.add("welcome-hide");
      setTimeout(() => overlay.remove(), 260);
    }
  }, 4000);

  /* ===== Efecto de tipeo ===== */
  const target = document.getElementById("type-target");
  if (target) {
    const fullText = target.textContent.trim();
    target.textContent = "";
    let i = 0;

    const speed = 50;
    const typer = setInterval(() => {
      target.textContent = fullText.slice(0, i++);
      if (i > fullText.length) {
        clearInterval(typer);
        setTimeout(() => (target.style.borderRight = "none"), 800);
      }
    }, speed);
  }
});
