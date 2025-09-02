

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

// Toggle
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// Destacar link
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(a => {
  if (a.getAttribute('href') === current) a.classList.add('is-active');
});

// Validação
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita envio real

    const nome = form.querySelector('#nome');
    const email = form.querySelector('#email');
    const msg = form.querySelector('#mensagem');
    const fb = document.getElementById('formFeedback');

    // Regras
    const okNome = nome.value.trim().length >= 2;
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const okMsg = msg.value.trim().length >= 10;

    if (okNome && okEmail && okMsg) {
      fb.hidden = false;
      fb.className = 'feedback ok';
      fb.textContent = 'Mensagem pronta para envio! (Demonstração: este formulário não envia dados.)';
      form.reset();
    } else {
      fb.hidden = false;
      fb.className = 'feedback err';
      fb.textContent = 'Verifique os campos: preencha nome, um email válido e uma mensagem com pelo menos 10 caracteres.';
    }
  });
}
