const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const backToTop = document.querySelector('.back-to-top');
const revealItems = document.querySelectorAll('.reveal-item');
const counters = document.querySelectorAll('.stat-number');

function toggleNav() {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
}

function handleScroll() {
  if (window.scrollY > 420) {
    backToTop.style.display = 'flex';
  } else {
    backToTop.style.display = 'none';
  }
}

function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        const target = document.querySelector(targetId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          siteNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
}

function animateCounters() {
  counters.forEach((counter) => {
    const target = +counter.dataset.target;
    let current = 0;
    const step = target / 60;
    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.ceil(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  });
}

function revealOnScroll(entries, observer) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      if (entry.target.classList.contains('stat-card')) {
        animateCounters();
      }
      observer.unobserve(entry.target);
    }
  });
}

function initReveal() {
  const observer = new IntersectionObserver(revealOnScroll, {
    threshold: 0.18,
  });
  revealItems.forEach((item) => observer.observe(item));
}

function validateContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;
  const messageArea = document.querySelector('#formMessage');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isValid = form.checkValidity();
    if (!isValid) {
      form.reportValidity();
      messageArea.textContent = 'Please complete all required fields.';
      return;
    }
    messageArea.textContent = 'Thank you — your request has been submitted. We will contact you soon.';
    form.reset();
  });
}

navToggle?.addEventListener('click', toggleNav);
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', handleScroll);
window.addEventListener('load', () => {
  smoothScroll();
  initReveal();
  validateContactForm();
});
