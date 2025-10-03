/* script.js - site interactivity for Ziplock */

/* NAV TOGGLE */
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle?.addEventListener('click', () => {
  nav.classList.toggle('open');
  navToggle.querySelector('i').classList.toggle('fa-bars');
  navToggle.querySelector('i').classList.toggle('fa-xmark');
});

/* Smooth scrolling for anchors */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#' || href === '') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile nav if open
      nav.classList.remove('open');
      navToggle.querySelector('i').classList.add('fa-bars');
      navToggle.querySelector('i').classList.remove('fa-xmark');
    }
  });
});

/* Populate year in footer */
document.getElementById('year').textContent = new Date().getFullYear();

/* Hero quick counters animation */
function animateCount(id, from, to, duration = 1400) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = null;
  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const value = Math.floor(progress * (to - from) + from);
    el.textContent = value.toLocaleString();
    if (progress < 1) window.requestAnimationFrame(step);
  }
  window.requestAnimationFrame(step);
}

/* Example values: change these to real data from backend */
const data = {
  trained: 1250,
  projects: 142,
  partners: 28,
  jobs: 860,
  products: 142
};

animateCount('trainedCount', 0, data.trained, 1300);
animateCount('projectsCount', 0, data.projects, 1200);
animateCount('partnersCount', 0, data.partners, 1000);

animateCount('counter-trained', 0, data.trained, 1500);
animateCount('counter-jobs', 0, data.jobs, 1500);
animateCount('counter-products', 0, data.products, 1500);
animateCount('counter-partners', 0, data.partners, 1500);

/* CONTACT FORM SUBMISSION (mock) */
const contactForm = document.getElementById('contactForm');
const heroContact = document.getElementById('heroContact');

function handleFormSubmit(form, msgElId = 'formMsg') {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending...';

    // collect values (simple)
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    // Simulate network request
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Send Message';
      const msgArea = document.getElementById(msgElId) || form.querySelector('.muted');
      if (msgArea) msgArea.textContent = 'Thank you — we received your message and will contact you shortly.';
      form.reset();
    }, 900);
  });
}

if (contactForm) handleFormSubmit(contactForm, 'formMsg');
if (heroContact) handleFormSubmit(heroContact);

/* Accessibility: focus outlines on keyboard only */
function handleFirstTab(e) {
  if (e.key === 'Tab') {
    document.documentElement.classList.add('user-is-tabbing');
    window.removeEventListener('keydown', handleFirstTab);
  }
}
window.addEventListener('keydown', handleFirstTab);

/* Optionally: detect when anchor '#1600...map' clicked to open maps (already an external link) */

/* OPTIONAL: Replace partner images with real logos when available */
