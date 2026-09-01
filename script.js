// script.js
// Small JavaScript for the responsive hamburger menu and simple interactions.

// Toggle mobile menu
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  const toggleMenu = () => {
    const isOpen = mainNav.classList.toggle('visible');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  };

  menuToggle.addEventListener('click', toggleMenu);

  document.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 720) {
        mainNav.classList.remove('visible');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      mainNav.classList.remove('visible');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}
