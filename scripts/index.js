const root = document.documentElement;
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.navbar__links');
const menuToggle = document.querySelector('.menu-toggle');
const themeToggle = document.querySelector('.theme-toggle');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Tema claro/escuro ---------- */
function setTheme(theme, persist) {
  root.setAttribute('data-theme', theme);
  if (persist) {
    try { localStorage.setItem('theme', theme); } catch (e) { /* armazenamento indisponível */ }
  }
}

themeToggle.addEventListener('click', () => {
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (err) { /* ignora */ }
  if (!saved) setTheme(e.matches ? 'dark' : 'light', false);
});

/* ---------- Menu mobile ---------- */
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menuToggle.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('open') && !navbar.contains(e.target)) setMenu(false);
});

/* ---------- Borda da navbar ao rolar ---------- */
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Link ativo conforme a seção visível ---------- */
const menuAnchors = [...navLinks.querySelectorAll('a')];
// O hero também é observado: no topo da página nenhum link fica ativo
const tracked = ['#header', ...menuAnchors.map((a) => a.getAttribute('href'))]
  .map((sel) => document.querySelector(sel))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = `#${entry.target.id}`;
    menuAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });

tracked.forEach((section) => sectionObserver.observe(section));

/* ---------- Animação de entrada ---------- */
const revealItems = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealItems.forEach((el) => revealObserver.observe(el));
}

/* ---------- Texto digitado no hero ---------- */
const typedEl = document.querySelector('.typed');
const phrases = [
  'Full-stack que ama design',
  'React · Next.js · React Native',
  'ASP.NET & C# no back-end',
  'Sempre aprendendo, sempre construindo',
];

if (typedEl && !reduceMotion) {
  let phrase = 0;
  let char = phrases[0].length;
  let deleting = true;

  const tick = () => {
    const current = phrases[phrase];
    char += deleting ? -1 : 1;
    typedEl.textContent = current.slice(0, char);

    let delay = deleting ? 35 : 70;
    if (!deleting && char === current.length) {
      deleting = true;
      delay = 2200;
    } else if (deleting && char === 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };

  setTimeout(tick, 2200);
}

/* ---------- Números ao vivo do GitHub (com valores do HTML como reserva) ---------- */
const GH_CACHE_KEY = 'gh-stats';
const GH_CACHE_TTL = 6 * 60 * 60 * 1000; // 6 horas: poupa o limite de 60 req/h da API

function showGithubStats(values) {
  document.querySelectorAll('[data-gh]').forEach((el) => {
    const v = values[el.dataset.gh];
    if (typeof v === 'number' && !Number.isNaN(v)) el.textContent = v;
  });
}

(function loadGithubStats() {
  try {
    const cached = JSON.parse(localStorage.getItem(GH_CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.at < GH_CACHE_TTL) {
      showGithubStats(cached.values);
      return;
    }
  } catch (e) { /* sem cache */ }

  fetch('https://api.github.com/users/arley-chock')
    .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
    .then((user) => {
      const values = {
        public_repos: user.public_repos,
        followers: user.followers,
        years: user.created_at
          ? Math.floor((Date.now() - new Date(user.created_at).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
          : null,
      };
      showGithubStats(values);
      try { localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ at: Date.now(), values })); } catch (e) { /* ignora */ }
    })
    .catch(() => { /* mantém os números estáticos do HTML */ });
})();

/* ---------- Ano no rodapé ---------- */
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
