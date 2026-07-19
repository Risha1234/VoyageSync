// Premium Travel Auth Experience

const authExperience = document.getElementById('authExperience');
const loginCard = document.getElementById('loginCard');
const signupCard = document.getElementById('signupCard');
const closeAuthBtn = document.getElementById('closeAuth');
const authOpenButtons = document.querySelectorAll('[data-open-auth]');
const switchAuthButtons = document.querySelectorAll('.switch-auth-btn');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

function openAuthExperience(mode = 'login') {
  if (!authExperience) return;
  authExperience.classList.add('open');
  authExperience.setAttribute('aria-hidden', 'false');
  switchToAuthMode(mode);
}

function closeAuthExperience() {
  if (!authExperience) return;
  authExperience.classList.remove('open');
  authExperience.setAttribute('aria-hidden', 'true');
}

function switchToAuthMode(mode) {
  if (mode === 'login') {
    loginCard.classList.add('active');
    signupCard.classList.remove('active');
  } else if (mode === 'signup') {
    signupCard.classList.add('active');
    loginCard.classList.remove('active');
  }
}

// Event Listeners
authOpenButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const mode = button.getAttribute('data-open-auth') || 'login';
    openAuthExperience(mode);
  });
});

switchAuthButtons.forEach((button) => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const mode = button.getAttribute('data-switch-to') || 'login';
    switchToAuthMode(mode);
  });
});

if (closeAuthBtn) {
  closeAuthBtn.addEventListener('click', closeAuthExperience);
}

// Close on background click
authExperience?.addEventListener('click', (event) => {
  if (event.target === authExperience) {
    closeAuthExperience();
  }
});

// Close on Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && authExperience?.classList.contains('open')) {
    closeAuthExperience();
  }
});

// Form submissions (frontend only)
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('Login form submitted');
    closeAuthExperience();
  });
}

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('Signup form submitted');
    closeAuthExperience();
  });
}
