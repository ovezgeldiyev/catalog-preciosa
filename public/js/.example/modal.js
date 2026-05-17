var modal = document.getElementById("modal");
var modalBtn = document.getElementById("modalBtn");
var modalClose = document.getElementById("modalClose");
var body = document.body;
modalBtn.onclick = function () {
  modal.classList.toggle("active");
  modalBtn.classList.toggle("active");
  body.classList.toggle("active");
};
modalClose.onclick = function () {
  modal.classList.remove("active");
  modalBtn.classList.remove("active");
  body.classList.remove("active");
};
window.addEventListener("click", (event) => {
  if (event.target == modal) {
    modal.classList.remove("active");
    modalBtn.classList.remove("active");
    body.classList.remove("active");
  }
});
