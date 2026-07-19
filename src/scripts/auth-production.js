// VoyageSync Premium Auth - Production Quality

class AuthManager {
  constructor() {
    this.authExperience = document.getElementById('authExperience');
    this.authOverlay = document.getElementById('authOverlay');
    this.closeAuthBtn = document.getElementById('closeAuth');
    this.authOpenButtons = document.querySelectorAll('[data-open-auth]');
    this.switchAuthButtons = document.querySelectorAll('.auth-toggle-btn');
    this.loginForm = document.getElementById('loginForm');
    this.signupForm = document.getElementById('signupForm');
    this.loginPanel = document.getElementById('loginPanel');
    this.signupPanel = document.getElementById('signupPanel');
    
    this.init();
  }

  init() {
    this.attachEventListeners();
  }

  attachEventListeners() {
    // Open auth buttons
    this.authOpenButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const mode = button.getAttribute('data-open-auth') || 'login';
        this.open(mode);
      });
    });

    // Switch between login and signup
    this.switchAuthButtons.forEach((button) => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const mode = button.getAttribute('data-switch-to') || 'login';
        this.switchMode(mode);
      });
    });

    // Close button
    if (this.closeAuthBtn) {
      this.closeAuthBtn.addEventListener('click', () => this.close());
    }

    // Close on overlay click
    if (this.authOverlay) {
      this.authOverlay.addEventListener('click', () => this.close());
    }

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.authExperience?.classList.contains('open')) {
        this.close();
      }
    });

    // Form submissions
    if (this.loginForm) {
      this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    }

    if (this.signupForm) {
      this.signupForm.addEventListener('submit', (e) => this.handleSignup(e));
    }

    // Form input validation
    const inputs = this.loginForm?.querySelectorAll('.form-input') || [];
    const signupInputs = this.signupForm?.querySelectorAll('.form-input') || [];
    [...inputs, ...signupInputs].forEach((input) => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  }

  open(mode = 'login') {
    if (!this.authExperience) return;
    this.authExperience.classList.add('open');
    this.authExperience.setAttribute('aria-hidden', 'false');
    this.switchMode(mode);
    document.body.style.overflow = 'hidden';
  }

  close() {
    if (!this.authExperience) return;
    this.authExperience.classList.remove('open');
    this.authExperience.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    this.clearAllErrors();
    this.resetForms();
  }

  switchMode(mode) {
    if (mode === 'login') {
      this.loginPanel?.classList.add('active');
      this.signupPanel?.classList.remove('active');
    } else if (mode === 'signup') {
      this.signupPanel?.classList.add('active');
      this.loginPanel?.classList.remove('active');
    }
  }

  validateField(input) {
    const value = input.value.trim();
    const type = input.type;
    const errorElement = this.getErrorElement(input);

    let error = '';

    if (!value) {
      error = `${this.getFieldLabel(input)} is required`;
    } else if (type === 'email' && !this.isValidEmail(value)) {
      error = 'Please enter a valid email address';
    } else if (input.minLength && value.length < input.minLength) {
      error = `Password must be at least ${input.minLength} characters`;
    } else if (input.id === 'signupConfirm') {
      const passwordInput = document.getElementById('signupPassword');
      if (value !== passwordInput.value) {
        error = 'Passwords do not match';
      }
    }

    if (error) {
      this.showFieldError(input, error);
    } else {
      this.clearFieldError(input);
    }

    return !error;
  }

  showFieldError(input, message) {
    const errorElement = this.getErrorElement(input);
    input.classList.add('error');
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.add('show');
    }
  }

  clearFieldError(input) {
    const errorElement = this.getErrorElement(input);
    input.classList.remove('error');
    if (errorElement) {
      errorElement.textContent = '';
      errorElement.classList.remove('show');
    }
  }

  clearAllErrors() {
    const allInputs = document.querySelectorAll('.form-input');
    allInputs.forEach((input) => {
      this.clearFieldError(input);
    });
  }

  getErrorElement(input) {
    const field = input.closest('.form-field');
    return field?.querySelector('.form-error') || null;
  }

  getFieldLabel(input) {
    const field = input.closest('.form-field');
    const label = field?.querySelector('.form-label');
    return label?.textContent || 'This field';
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  validateForm(form) {
    const inputs = form.querySelectorAll('.form-input[required]');
    let isValid = true;

    inputs.forEach((input) => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  resetForms() {
    if (this.loginForm) this.loginForm.reset();
    if (this.signupForm) this.signupForm.reset();
  }

  handleLogin(e) {
    e.preventDefault();

    if (!this.validateForm(this.loginForm)) {
      return;
    }

    const submitBtn = this.loginForm.querySelector('button[type="submit"]');
    this.setLoading(submitBtn, true);

    // Simulate API call
    setTimeout(() => {
      this.setLoading(submitBtn, false);
      this.close();
      // In a real app, you would redirect or update UI here
      console.log('Login successful (mock)');
    }, 1200);
  }

  handleSignup(e) {
    e.preventDefault();

    if (!this.validateForm(this.signupForm)) {
      return;
    }

    const submitBtn = this.signupForm.querySelector('button[type="submit"]');
    this.setLoading(submitBtn, true);

    // Simulate API call
    setTimeout(() => {
      this.setLoading(submitBtn, false);
      this.close();
      // In a real app, you would redirect or update UI here
      console.log('Signup successful (mock)');
    }, 1200);
  }

  setLoading(button, isLoading) {
    if (!button) return;
    button.disabled = isLoading;
    if (isLoading) {
      button.classList.add('loading');
    } else {
      button.classList.remove('loading');
    }
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  new AuthManager();
});
