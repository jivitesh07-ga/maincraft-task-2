// Shared navigation. Without JavaScript, the basic page links remain visible.
document.documentElement.classList.add('js');

const nav = document.querySelector('#main-nav');
const menuButton = document.querySelector('.menu-toggle');
const servicesMenu = document.querySelector('.services-menu');
const dropdownButton = document.querySelector('.dropdown-toggle');
const desktopLayout = window.matchMedia('(min-width: 850px)');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function setDropdown(open) {
  servicesMenu.classList.toggle('is-open', open);
  dropdownButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'false';
  setMenu(open);
  if (!open) setDropdown(false);
});

dropdownButton.addEventListener('click', () => {
  setDropdown(dropdownButton.getAttribute('aria-expanded') === 'false');
});

// Close navigation after selecting any link, including a same-page anchor.
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    setMenu(false);
    setDropdown(false);
  });
});

document.addEventListener('click', event => {
  if (!servicesMenu.contains(event.target)) setDropdown(false);
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
    setMenu(false);
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropdownButton.getAttribute('aria-expanded') === 'true') {
    setDropdown(false);
    dropdownButton.focus();
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

desktopLayout.addEventListener('change', () => {
  setMenu(false);
  setDropdown(false);
});

// Contact form logic only runs on contact.html.
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  const nameField = document.querySelector('#name');
  const emailField = document.querySelector('#email');
  const messageField = document.querySelector('#message');
  const messageCount = document.querySelector('#message-count');
  const feedback = document.querySelector('#form-feedback');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const fields = [nameField, emailField, messageField];

  // Use JavaScript validation in place of the browser's native popup,
  // so missing fields trigger the alert required by Task 2.
  contactForm.noValidate = true;

  const servicePrompts = {
    'web-design': 'Tell us about your web design project...',
    'app-development': 'Tell us about the app you want to build...',
    'cloud-solutions': 'Tell us about your cloud or infrastructure needs...'
  };
  const selectedService = new URLSearchParams(window.location.search).get('service');
  if (Object.prototype.hasOwnProperty.call(servicePrompts, selectedService)) {
    messageField.placeholder = servicePrompts[selectedService];
  }

  function getFieldError(field) {
    const value = field.value.trim();
    if (field === nameField) {
      if (!value) return 'Please enter your name.';
      if (value.length > 100) return 'Use no more than 100 characters.';
    } else if (field === emailField) {
      if (!value) return 'Please enter your email address.';
      if (value.length > 254 || field.validity.typeMismatch ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return 'Please enter a valid email address (e.g. you@example.com).';
      }
    } else if (field === messageField) {
      if (!value) return 'Please enter a message.';
      if (value.length > 1200) return 'Use no more than 1200 characters.';
    }
    return '';
  }

  function setFieldError(field, error) {
    const errorElement = document.querySelector('#' + field.id + '-error');
    errorElement.textContent = error;
    errorElement.hidden = !error;
    if (error) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  function showFeedback(message, type = '') {
    feedback.textContent = message;
    feedback.className = 'form-feedback' + (type ? ' is-' + type : '');
  }

  function updateMessageCount() {
    messageCount.textContent = messageField.value.length + ' / 1200';
  }

  fields.forEach(field => {
    field.addEventListener('input', () => {
      // Once an error is shown, update it while the person corrects the field.
      if (field.hasAttribute('aria-invalid')) setFieldError(field, getFieldError(field));
      if (field === messageField) updateMessageCount();
      showFeedback('');
    });
  });

  contactForm.addEventListener('submit', event => {
    // Task 2 is frontend-only: never submit values to a server.
    event.preventDefault();

    const invalidFields = fields.filter(field => {
      const error = getFieldError(field);
      setFieldError(field, error);
      return Boolean(error);
    });

    if (invalidFields.length) {
      const missingFields = invalidFields.filter(field => !field.value.trim());
      const message = missingFields.length
        ? 'Please fill in all required fields: name, email and message.'
        : 'Please correct the highlighted fields before continuing.';
      showFeedback(message, 'error');
      window.alert(message);
      invalidFields[0].focus();
      return;
    }

    // We don't store personal information or claim that anything was sent.
    contactForm.reset();
    updateMessageCount();
    showFeedback('Validation successful! Your form is ready. This frontend demo did not send or store the message.', 'success');
  });

  // Enable submission only after the validation handler is attached.
  submitButton.disabled = false;
  updateMessageCount();
}
