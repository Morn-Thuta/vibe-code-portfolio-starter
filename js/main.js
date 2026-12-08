const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
let menuCloseTimer;

function updateThemeControl() {
  const isLight = root.dataset.theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
}

function setTheme(theme) {
  root.dataset.theme = theme;
  updateThemeControl();
  try {
    localStorage.setItem('journey-theme', theme);
  } catch (error) {
    // Theme changes still work when browser storage is unavailable.
  }
}

themeToggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
});
updateThemeControl();

function closeMobileNav(restoreFocus) {
  if (mobileNav.hidden) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mobileNav.setAttribute('aria-hidden', 'true');
  mobileNav.inert = true;
  mobileNav.classList.remove('open');
  window.clearTimeout(menuCloseTimer);
  menuCloseTimer = window.setTimeout(() => {
    mobileNav.hidden = true;
  }, 220);
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeMobileNav(true);
    return;
  }
  window.clearTimeout(menuCloseTimer);
  mobileNav.hidden = false;
  mobileNav.inert = false;
  mobileNav.setAttribute('aria-hidden', 'false');
  window.requestAnimationFrame(() => mobileNav.classList.add('open'));
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Close navigation');
  mobileNav.querySelector('a').focus();
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    closeMobileNav(false);
    if (target) {
      window.setTimeout(() => target.focus({ preventScroll: true }), 0);
    }
  });
});

document.addEventListener('pointerdown', event => {
  if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
  if (mobileNav.contains(event.target) || menuToggle.contains(event.target)) return;
  closeMobileNav(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMobileNav(true);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth <= 1120 || menuToggle.getAttribute('aria-expanded') !== 'true') return;
  closeMobileNav(false);
  document.querySelector('.desktop-nav a').focus();
});

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}
