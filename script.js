// script.js

// Button hover animation
const floatButtons = document.querySelectorAll('.btn-primary, .plan-btn');
floatButtons.forEach(btn => {
  btn.addEventListener('mouseover', () => { btn.style.transform = 'scale(1.1)'; });
  btn.addEventListener('mouseout', () => { btn.style.transform = 'scale(1)'; });
});

// Form submission alerts
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Form submitted successfully!');
    form.reset();
  });
});

// Nutrient deficit detection (random simulation)
function updateNutrients() {
  const deficits = ['Vitamin D', 'Iron', 'Calcium', 'None'];
  const deficitEl = document.getElementById('deficit');
  if(deficitEl) {
    const random = deficits[Math.floor(Math.random() * deficits.length)];
    deficitEl.textContent = random;
    if(random !== 'None') deficitEl.style.color = '#d32f2f';
    else deficitEl.style.color = '#388e3c';
  }
}

// Animated progress bars
function animateProgressBars() {
  const bars = document.querySelectorAll('.progress-bar');
  bars.forEach(bar => {
    const value = bar.getAttribute('data-value');
    bar.style.width = '0%';
    let width = 0;
    const interval = setInterval(() => {
      if(width >= value) clearInterval(interval);
      else {
        width++;
        bar.style.width = width + '%';
        bar.textContent = width + '%';
      }
    }, 20);
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Animate progress bars on page load
window.addEventListener('load', () => {
  if(document.querySelectorAll('.progress-bar').length > 0) animateProgressBars();
});
