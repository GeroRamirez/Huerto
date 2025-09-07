const form = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const comentario = document.getElementById("comentario").value;
  const estrellas = document.getElementById("estrellas").value;

  const reviewItem = document.createElement("div");
  reviewItem.classList.add("list-group-item", "list-group-item-action", "mb-2", "shadow-sm", "rounded");

  reviewItem.innerHTML = `
    <h5 class="mb-1">${nombre} <small class="text-warning">${"⭐".repeat(estrellas)}</small></h5>
    <p class="mb-1">${comentario}</p>
    <small class="text-muted">Hace un momento</small>
  `;

  reviewsList.prepend(reviewItem);
  form.reset();
});