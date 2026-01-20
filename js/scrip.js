// --------------------
// CÓDIGO PARA BOTÓN HAMBURGUESA
// --------------------
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// Alternar visibilidad del menú
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
  navToggle.textContent = navLinks.classList.contains('show') ? '✕' : '☰';
});

// Cerrar menú al seleccionar un enlace
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('show')) {
      navLinks.classList.remove('show');
      navToggle.textContent = '☰';
    }
  });
});