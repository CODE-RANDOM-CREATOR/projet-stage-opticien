document.addEventListener("DOMContentLoaded", () => {
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");
  const slide = document.querySelector(".slide");

  next.addEventListener("click", () => {
    const items = document.querySelectorAll(".item");
    slide.appendChild(items[0]);
  });

  prev.addEventListener("click", () => {
    const items = document.querySelectorAll(".item");
    slide.prepend(items[items.length - 1]);
  });
});

/* =========================================================
   CARROUSEL AUTOMATIQUE DES MARQUES
   - Fait défiler les logos en boucle
   - Met l’animation en pause au survol
   ========================================================= */

// 🎯 Sélectionne le conteneur principal du carrousel
const marquesTrack = document.querySelector(".marques-track");

// 🧭 Vérifie qu’il existe avant d’ajouter les événements
if (marquesTrack) {
  // ⏸️ Met en pause le défilement au survol
  marquesTrack.addEventListener("mouseenter", () => {
    marquesTrack.style.animationPlayState = "paused";
  });

  // ▶️ Relance le défilement quand la souris quitte la zone
  marquesTrack.addEventListener("mouseleave", () => {
    marquesTrack.style.animationPlayState = "running";
  });
}
