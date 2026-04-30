// Nav shrink on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  menuToggle.classList.remove('active');
  mobileMenu.classList.remove('active');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
  const isOpening = !mobileMenu.classList.contains('active');
  menuToggle.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = isOpening ? 'hidden' : '';
});

// Close button inside the menu
document.getElementById('mobileMenuClose').addEventListener('click', closeMobileMenu);

// Close when a nav link is clicked
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', closeMobileMenu);
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Trigger counters when stats become visible
      if (entry.target.classList.contains('stats') || entry.target.querySelector('.counter')) {
        animateCounters(entry.target);
      }
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => io.observe(el));

// Number counter animation
function animateCounters(scope) {
  const counters = scope.querySelectorAll('.counter');
  counters.forEach(counter => {
    if (counter.dataset.animated) return;
    counter.dataset.animated = '1';
    const target = parseFloat(counter.dataset.target);
    const duration = 1800;
    const start = performance.now();
    const isInteger = Number.isInteger(target);
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = target * eased;
      counter.textContent = isInteger ? Math.round(value) : value.toFixed(1);
      if (t < 1) requestAnimationFrame(tick);
      else counter.textContent = isInteger ? target : target.toFixed(1);
    }
    requestAnimationFrame(tick);
  });
}

// Also kick stats counter when stats section enters
const statsSection = document.querySelector('.stats');
if (statsSection) {
  const statsIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters(statsSection);
        statsIO.unobserve(statsSection);
      }
    });
  }, { threshold: 0.3 });
  statsIO.observe(statsSection);
}