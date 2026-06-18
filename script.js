// ── Hamburger / menú móvil ──
const ham      = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

ham.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  ham.classList.toggle('open', open);
  ham.setAttribute('aria-expanded', open);
});

// Cerrar al hacer clic en un enlace
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    ham.classList.remove('open');
    ham.setAttribute('aria-expanded', false);
  });
});

// Cerrar al hacer clic fuera del menú
document.addEventListener('click', (e) => {
  if (!ham.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('open');
    ham.classList.remove('open');
  }
});

// ── Versículo del día (carrusel) ──
const verses = [
  { text: "Porque tanto amó Dios al mundo que dio a su Hijo unigénito, para que todo el que crea en él no se pierda, sino que tenga vida eterna.", ref: "Juan 3:16" },
  { text: "El que habita al abrigo del Altísimo se acoge a la sombra del Todopoderoso.", ref: "Salmo 91:1" },
  { text: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.", ref: "Proverbios 3:5" },
  { text: "Todo lo puedo en Cristo que me fortalece.", ref: "Filipenses 4:13" },
  { text: "El Señor es mi pastor; nada me falta.", ref: "Salmo 23:1" },
];
let current = 0;
let verseTimer = null;

const vText = document.getElementById('verseText');
const vRef  = document.getElementById('verseRef');
const vNav  = document.getElementById('verseNav');

function showVerse(i) {
  vText.classList.remove('visible');
  vRef.classList.remove('visible');
  setTimeout(() => {
    vText.textContent = '\u201C' + verses[i].text + '\u201D';
    vRef.textContent  = '\u2014 ' + verses[i].ref;
    vText.classList.add('visible');
    vRef.classList.add('visible');
  }, 300);
  vNav.querySelectorAll('.verse-dot').forEach((d, j) => d.classList.toggle('active', j === i));
}

function startAutoRotate() {
  clearInterval(verseTimer);
  verseTimer = setInterval(() => {
    current = (current + 1) % verses.length;
    showVerse(current);
  }, 6000);
}

verses.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'verse-dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', 'Versículo ' + (i + 1));
  dot.addEventListener('click', () => {
    current = i;
    showVerse(i);
    startAutoRotate(); // reiniciar timer al hacer clic
  });
  vNav.appendChild(dot);
});

startAutoRotate();

// Mostrar el primer versículo al llegar a la sección (IntersectionObserver)
const verseSection = document.getElementById('verse');
const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    showVerse(0);
    observer.disconnect();
  }
}, { threshold: 0.25 });
observer.observe(verseSection);

// ── Formulario de contacto ──
document.getElementById('sendBtn').addEventListener('click', () => {
  const name  = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!name || !email) {
    alert('Por favor ingresa tu nombre y correo electrónico.');
    return;
  }
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
});

// ── Resaltado activo en la navegación al hacer scroll ──
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const y = window.scrollY + 80;
  sections.forEach(sec => {
    const top  = sec.offsetTop;
    const h    = sec.offsetHeight;
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) {
      link.style.color = (y >= top && y < top + h) ? 'var(--gold-lt)' : '';
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
