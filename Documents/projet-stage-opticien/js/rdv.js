// js/rdv.js
// Ce script gère l’affichage du formulaire de prise de rendez-vous
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn-rdv");
  const form = document.getElementById("rdv-form");

  if (!btn || !form) return; // sécurité si l’un des deux éléments est absent

  btn.addEventListener("click", (e) => {
    e.preventDefault();

    // Si le formulaire est caché, on l’affiche
    if (form.hasAttribute("hidden")) {
      form.removeAttribute("hidden");

      // Optionnel : on masque le bouton pour ne pas recliquer dessus
      // btn.style.display = "none";

      // On fait défiler la page jusqu’au formulaire avec une animation fluide
      form.scrollIntoView({ behavior: "smooth", block: "start" });

      // Focus sur le premier champ du formulaire
      const firstField = form.querySelector("input, textarea, select");
      if (firstField) firstField.focus();
    } else {
      // Si on reclique, on le re-cache
      form.setAttribute("hidden", "");
      // btn.style.display = "";
    }
  });
});
