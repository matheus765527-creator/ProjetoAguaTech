const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "0 15px 35px rgba(0,180,255,0.3)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "0 5px 20px rgba(0,0,0,0.08)";
  });
});