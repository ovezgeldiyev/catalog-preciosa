// menu start
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
const categories = document.getElementById("categories");
const closeBtns = document.querySelectorAll(".dropClose");
closeBtns.forEach((closeBtn) => {
  closeBtn.onclick = () => {
    if (categories.classList.contains("active")) {
      categories.classList.remove("active");
    }
  };
});
menuBtn.onclick = function () {
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  categories.classList.toggle("active");
};

// menu end
// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// tab start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// tab end



// if ($(window).width() < 650) {
//   $("input[type='search']").attr("placeholder", "Např.: 311-19001-10/0-10050");
// } else {
//   $("input[type='search']").attr(
//     "placeholder",
//     "Vyhledejte dle číselného kódu produktu např.: 311-19001-10/0-10050"
//   );
// }
// window.addEventListener("resize", (e) => {
//   if ($(window).width() < 650) {
//     $("input[type='search']").attr(
//       "placeholder",
//       "Např.: 311-19001-10/0-10050"
//     );
//   } else {
//     $("input[type='search']").attr(
//       "placeholder",
//       "Vyhledejte dle číselného kódu produktu např.: 311-19001-10/0-10050"
//     );
//   }
// });
