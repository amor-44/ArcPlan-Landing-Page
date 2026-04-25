import "./style.css";
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.toggle("hidden");
  menu.classList.toggle("flex");
});

document.addEventListener("click", (e) => {
  if (
    menu.classList.contains("flex") &&
    !menu.contains(e.target) &&
    e.target !== menuBtn
  ) {
    menu.classList.add("hidden");
    menu.classList.remove("flex");
  }
});

const menuLinks = menu.querySelectorAll("a");

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.add("hidden");
    menu.classList.remove("flex");
  });
});

const scrollToTopBtn = document.getElementById("scrollToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible", "translate-y-5");
    scrollToTopBtn.classList.add("opacity-100", "visible", "translate-y-0");
  } else {
    scrollToTopBtn.classList.add("opacity-0", "invisible", "translate-y-5");
    scrollToTopBtn.classList.remove("opacity-100", "visible", "translate-y-0");
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

