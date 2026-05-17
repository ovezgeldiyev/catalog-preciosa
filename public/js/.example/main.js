var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.addEventListener("click", (event) => {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
});
// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.pageYOffset >= 400) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end

(() => {
  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    const dropdownTitle = dropdown.querySelector(".dropdown__title");
    const dropdownContent = dropdown.querySelector(".dropdown__content");

    const clickEventHandle = (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("active");
        window.removeEventListener("click", clickEventHandle);
      }
    };
    dropdown.onclick = () => {
      if (dropdown.classList.contains("active")) {
        dropdown.classList.remove("active");
        window.removeEventListener("click", clickEventHandle);
      } else {
        dropdown.classList.add("active");
        window.addEventListener("click", clickEventHandle);
      }
    };
  });
})();
luxy.init({
  wrapper: "#luxy",
  targets: ".luxy-el",
  wrapperSpeed: 0.05,
});
var wow = new WOW({
  boxClass: "wow",
  animateClass: "animated",
  offset: 0,
  mobile: true,
  live: true,
  scrollContainer: null,
  resetAnimation: true,
});
wow.init();
