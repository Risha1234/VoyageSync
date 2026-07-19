const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const authModal = document.getElementById('authModal');
const closeAuthModal = document.getElementById('closeAuthModal');
const authOpenButtons = document.querySelectorAll('[data-open-auth]');
const authTabs = document.querySelectorAll('[data-auth-tab]');
const authScreens = document.querySelectorAll('.auth-screen');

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

function openAuthModal(mode = 'login') {
  if (!authModal) return;
  authModal.classList.add('open');
  authModal.setAttribute('aria-hidden', 'false');
  setAuthMode(mode);
}

function closeAuthModalHandler() {
  if (!authModal) return;
  authModal.classList.remove('open');
  authModal.setAttribute('aria-hidden', 'true');
}

function setAuthMode(mode) {
  authTabs.forEach((tab) => {
    const isActive = tab.getAttribute('data-auth-tab') === mode;
    tab.classList.toggle('active', isActive);
  });

  authScreens.forEach((screen) => {
    const isActive = screen.id === `${mode}Screen`;
    screen.classList.toggle('active', isActive);
  });
}

authOpenButtons.forEach((button) => {
  button.addEventListener('click', () => {
    openAuthModal(button.getAttribute('data-open-auth') || 'login');
  });
});

authTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setAuthMode(tab.getAttribute('data-auth-tab') || 'login');
  });
});

if (closeAuthModal) {
  closeAuthModal.addEventListener('click', closeAuthModalHandler);
}

authModal?.addEventListener('click', (event) => {
  if (event.target === authModal) {
    closeAuthModalHandler();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeAuthModalHandler();
  }
});
