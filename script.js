const $ = (selector) => document.querySelector(selector);
const toast = $('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

const menuToggle = $('#menuToggle');
const nav = $('#nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

const surprises = [
  'Breaking news: Aalia remains the prettiest girl on the planet. Sources: the stars. ⭐',
  'Reminder: a one-minute Aalia task may require snacks, a nap and a second calendar.',
  'Political analysis? Ready. Goofy side quest? Readier. 🗳️',
  'The stars called. They said Aalia is making them look underdressed. ✨',
  'Sleep + Aalia = an iconic duo. This has been scientifically confirmed by vibes. 💤'
];
$('#surpriseBtn').addEventListener('click', () => {
  const message = surprises[Math.floor(Math.random() * surprises.length)];
  showToast(message);
  burst(window.innerWidth * .52, window.innerHeight * .48, 13);
});

function burst(x, y, count = 18) {
  const symbols = ['✦', '✧', '★', '⭐', '♡'];
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'confetti-star';
    star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.color = ['#ffcf38', '#ff7fb6', '#65bfff', '#bba5ff'][i % 4];
    star.style.setProperty('--dx', `${(Math.random() - .5) * 280}px`);
    star.style.setProperty('--dy', `${(Math.random() - .7) * 280}px`);
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1500);
  }
}
$('#starBtn').addEventListener('click', (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 32);
  showToast('One freshly delivered star for Aalia. ✦');
});

const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('.gallery-photo').forEach(photo => {
  photo.addEventListener('click', () => {
    lightboxImage.src = photo.dataset.full;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
$('#lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });

// Decorative stars gently appear when the page is first opened.
window.addEventListener('load', () => {
  setTimeout(() => burst(window.innerWidth * .8, 110, 8), 500);
});
