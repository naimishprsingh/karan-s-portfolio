// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Route-line scroll progress (the page's signature spine)
const routeFill = document.getElementById('routeFill');
function updateRouteLine() {
  if (!routeFill) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  routeFill.style.height = Math.min(100, Math.max(0, pct)) + '%';
}
window.addEventListener('scroll', updateRouteLine, { passive: true });
window.addEventListener('resize', updateRouteLine);
updateRouteLine();

// Hero widget: cycle the delivery tracker through its steps
const steps = Array.from(document.querySelectorAll('.tracker__step'));
const statusEl = document.getElementById('chatStatus');
const statusLabels = ['confirming…', 'preparing…', 'on the way…', 'delivered'];

let current = 0;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderStep(index) {
  steps.forEach((step, i) => {
    step.classList.remove('is-active', 'is-done');
    if (i < index) step.classList.add('is-done');
    if (i === index) step.classList.add('is-active');
  });
  if (statusEl) statusEl.textContent = statusLabels[index];
}

if (steps.length) {
  renderStep(0);
  if (!prefersReducedMotion) {
    setInterval(() => {
      current = (current + 1) % steps.length;
      renderStep(current);
    }, 2200);
  } else {
    renderStep(steps.length - 1);
  }
}

// Highlight current "stop" in the nav based on scroll position
const sections = Array.from(document.querySelectorAll('main section[data-stop]'));
const navLinks = Array.from(document.querySelectorAll('.topbar__nav a'));

if ('IntersectionObserver' in window && sections.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.style.color = link.getAttribute('href') === '#' + id ? 'var(--dispatch)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach((section) => observer.observe(section));
}
