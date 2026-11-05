// =========================================================
// Portfolio scripts
// =========================================================

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = (() => {
  try { return localStorage.getItem("journey-theme"); } catch (error) { return null; }
})();
const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Night" : "Day";
  themeToggle.classList.toggle("is-light", !isDark);
  try { localStorage.setItem("journey-theme", theme); } catch (error) {}
}

setTheme(initialTheme);
themeToggle.addEventListener("click", () => {
  root.classList.add("theme-changing");
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  window.setTimeout(() => root.classList.remove("theme-changing"), 550);
});

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.classList.toggle("open", !isOpen);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("open");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const filters = document.querySelectorAll(".collection-nav a");
const collections = document.querySelectorAll(".journey-board, .destination, .collection, .projects-band");

filters.forEach((filter) => {
  filter.addEventListener("click", (event) => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;
    collections.forEach((collection) => {
      collection.classList.toggle("filtered-out", category !== "all" && collection.dataset.category !== category);
    });
    if (category === "projects") {
      document.querySelector(".projects-band").classList.remove("filtered-out");
    }
    event.preventDefault();
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");
const lightboxButtons = [...document.querySelectorAll("[data-lightbox]")];
let activeImage = 0;

function showLightbox(index) {
  activeImage = (index + lightboxButtons.length) % lightboxButtons.length;
  const button = lightboxButtons[activeImage];
  const image = button.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = button.dataset.caption || image.alt;
}

lightboxButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showLightbox(index);
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add("open"));
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  window.setTimeout(() => { lightbox.hidden = true; }, 250);
}

lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showLightbox(activeImage - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showLightbox(activeImage + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showLightbox(activeImage - 1);
  if (event.key === "ArrowRight") showLightbox(activeImage + 1);
});

window.addEventListener("scroll", () => {
  document.querySelectorAll(".destination-hero img").forEach((image) => {
    const destination = image.closest(".destination");
    const rect = destination.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      image.style.transform = `translateY(${Math.max(-12, Math.min(12, rect.top / -18))}px) scale(1.04)`;
    }
  });
}, { passive: true });
