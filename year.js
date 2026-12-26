/* fills the footer year on the legal and 404 pages */
document.querySelectorAll("[data-year], #year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
