// Simple form validations for login, signup, and feedback

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
  const field = input.closest('.field');
  if (!field) return;
  let err = field.querySelector('.error');
  if (!err) {
    err = document.createElement('div');
    err.className = 'error';
    field.appendChild(err);
  }
  err.textContent = message;
  field.classList.add('has-error');
}

function clearError(input) {
  const field = input.closest('.field');
  if (!field) return;
  field.classList.remove('has-error');
  const err = field.querySelector('.error');
  if (err) err.textContent = '';
}

function validateLogin(form) {
  const email = form.querySelector('input[type="email"]');
  const password = form.querySelector('input[type="password"]');
  let ok = true;
  if (!email.value.trim()) { showError(email, 'Email is required'); ok = false; } else if (!isValidEmail(email.value)) { showError(email, 'Enter a valid email'); ok = false; } else { clearError(email); }
  if (!password.value.trim()) { showError(password, 'Password is required'); ok = false; } else if (password.value.length < 6) { showError(password, 'At least 6 characters'); ok = false; } else { clearError(password); }
  return ok;
}

function validateSignup(form) {
  const name = form.querySelector('input[name="name"]');
  const email = form.querySelector('input[type="email"]');
  const password = form.querySelector('input[name="password"]');
  let ok = true;
  if (!name.value.trim()) { showError(name, 'Name is required'); ok = false; } else { clearError(name); }
  if (!email.value.trim()) { showError(email, 'Email is required'); ok = false; } else if (!isValidEmail(email.value)) { showError(email, 'Enter a valid email'); ok = false; } else { clearError(email); }
  if (!password.value.trim()) { showError(password, 'Password is required'); ok = false; } else if (password.value.length < 6) { showError(password, 'At least 6 characters'); ok = false; } else { clearError(password); }
  return ok;
}

function validateFeedback(form) {
  const name = form.querySelector('input[name="name"]');
  const email = form.querySelector('input[type="email"]');
  const message = form.querySelector('textarea[name="message"]');
  let ok = true;
  if (!name.value.trim()) { showError(name, 'Name is required'); ok = false; } else { clearError(name); }
  if (!email.value.trim()) { showError(email, 'Email is required'); ok = false; } else if (!isValidEmail(email.value)) { showError(email, 'Enter a valid email'); ok = false; } else { clearError(email); }
  if (!message.value.trim()) { showError(message, 'Message is required'); ok = false; } else if (message.value.trim().length < 10) { showError(message, 'Please write at least 10 characters'); ok = false; } else { clearError(message); }
  return ok;
}

function attachFormHandlers() {
  const login = document.getElementById('login-form');
  if (login) {
    login.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateLogin(login)) {
        login.classList.add('submitted');
        if (window.toast) window.toast('Logged in successfully', 'success');
      }
    });
  }

  const signup = document.getElementById('signup-form');
  if (signup) {
    signup.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateSignup(signup)) {
        signup.classList.add('submitted');
        if (window.toast) window.toast('Account created successfully', 'success');
      }
    });
  }

  const feedback = document.getElementById('feedback-form');
  if (feedback) {
    feedback.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateFeedback(feedback)) {
        feedback.classList.add('submitted');
        if (window.toast) window.toast('Thank you for your feedback!', 'success');
        setTimeout(() => { window.location.href = 'success.html'; }, 600);
      }
    });
  }
}

window.addEventListener('DOMContentLoaded', attachFormHandlers);


