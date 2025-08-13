// Initialize AOS
AOS.init({
  duration: 1000,
  once: false, // Animation triggers on every scroll into view
});
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
