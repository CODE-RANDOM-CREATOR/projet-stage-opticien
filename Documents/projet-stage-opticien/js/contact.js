// Sélection du formulaire et du message
const form = document.querySelector("#contact-form");
const messageBox = document.querySelector("#form-message");

/* 🔄 Réinitialisation du message au rechargement de la page */
window.addEventListener("load", () => {
  if (messageBox) {
    messageBox.textContent = "";
    messageBox.classList.remove("visible", "error");
  }
});

// Gestion de la soumission du formulaire
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
      });

      const result = await response.text();

      // ✅ Affiche le message de succès
      messageBox.textContent = result;
      messageBox.classList.remove("error");
      messageBox.classList.add("visible");
      messageBox.style.color = "#2e7d32";
      form.reset();
    } catch (error) {
      // ❌ En cas d’erreur
      messageBox.textContent =
        "Une erreur est survenue. Veuillez réessayer plus tard.";
      messageBox.classList.add("error", "visible");
      messageBox.style.color = "#c62828";
    }
  });
}
