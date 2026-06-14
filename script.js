/**
 * Toldos Miranda – script.js
 * Funcionalidades: menu mobile, header scroll, active nav,
 * scroll reveal, formulário → WhatsApp, ano do footer.
 */

/* ── CONFIGURAÇÃO ── */
// Para alterar o número de WhatsApp, mude aqui:
const WHATSAPP_NUMBER = '5512988410028'; // Formato: código do país + DDD + número

/* ── REFERÊNCIAS DOM ── */
const header      = document.getElementById('header');
const hamburger   = document.getElementById('hamburger');
const nav         = document.getElementById('nav');
const navLinks    = document.querySelectorAll('.nav__link');
const enviarBtn   = document.getElementById('enviar-btn');
const anoEl       = document.getElementById('ano');

/* ── ANO NO FOOTER ── */
if (anoEl) anoEl.textContent = new Date().getFullYear();

/* ── MENU MOBILE (hamburger) ── */
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  nav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  // Impede scroll do body quando menu está aberto
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Fecha menu ao clicar em um link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Fecha menu ao clicar fora
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ── HEADER SCROLL SHADOW ── */
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
};
window.addEventListener('scroll', onScroll, { passive: true });

/* ── ACTIVE NAV LINK baseado na seção visível ── */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY + 80; // compensa altura do header fixo

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // executa só uma vez
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── FORMULÁRIO → WHATSAPP ── */
if (enviarBtn) {
  enviarBtn.addEventListener('click', () => {
    const nome     = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const servico  = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação simples
    if (!nome) {
      alert('Por favor, informe seu nome.');
      document.getElementById('nome').focus();
      return;
    }
    if (!telefone) {
      alert('Por favor, informe seu telefone ou WhatsApp.');
      document.getElementById('telefone').focus();
      return;
    }
    if (!servico) {
      alert('Por favor, selecione o tipo de serviço.');
      document.getElementById('servico').focus();
      return;
    }

    // Monta mensagem
    const msg = [
      `Olá! Vim pelo site da Toldos Miranda.`,
      ``,
      `*Nome:* ${nome}`,
      `*Telefone:* ${telefone}`,
      `*Serviço desejado:* ${servico}`,
      mensagem ? `*Mensagem:* ${mensagem}` : '',
      ``,
      `Gostaria de solicitar um orçamento, por favor!`
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* ── SMOOTH SCROLL para links âncora (fallback navegadores antigos) ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = header.offsetHeight + 8;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── MÁSCARA TELEFONE ── */
const telInput = document.getElementById('telefone');
if (telInput) {
  telInput.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').substring(0, 11);
    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    } else if (v.length > 0) {
      v = v.replace(/^(\d*)$/, '($1');
    }
    e.target.value = v;
  });
}

/* ── LAZY LOAD simples para imagens de galeria ── */
// Se você adicionar imagens reais com data-src, este observer as carrega ao entrar na tela
const lazyImages = document.querySelectorAll('img[data-src]');
if (lazyImages.length) {
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  lazyImages.forEach(img => imgObserver.observe(img));
}
