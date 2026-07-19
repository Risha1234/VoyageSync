const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
  });
});
