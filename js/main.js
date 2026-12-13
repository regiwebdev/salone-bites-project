// main.js - runs on every page
// Feature 1: mobile menu button

// Tell the CSS that JavaScript is working (the menu is only hidden when this is true)
document.documentElement.classList.add("js");

const menuButton = document.querySelector(".nav-toggle");
const menu = document.querySelector(".main-nav");

if (menuButton && menu) {
  // Open or close the menu when the button is clicked
  menuButton.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });

  // Close the menu when the Escape key is pressed
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", false);
      menuButton.textContent = "Menu";
      menuButton.focus();
    }
  });
}


// Feature 6: elements fade in as they scroll into view
// (skipped for people who have turned off animations in their device settings)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealItems = document.querySelectorAll(".card, .section-title, .hero-text, .hero-image, .split > *, .steps li");

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible"); // fade in
        observer.unobserve(entry.target);      // only animate once
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    item.classList.add("reveal"); // start hidden
    observer.observe(item);
  });
}
