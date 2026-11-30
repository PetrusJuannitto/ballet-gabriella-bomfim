/**
 * Ballet Gabriella Bomfim — scripts do site
 * 1. Ano atual no rodapé
 * 2. Menu mobile (abrir/fechar)
 * 3. Animação de entrada das seções ao rolar a página
 * 4. Pétalas caindo no topo
 * 5. Galeria: foto ampliada ao clicar
 */

document.addEventListener('DOMContentLoaded', () => {
  setCurrentYear();
  initMobileMenu();
  initRevealOnScroll();
  createPetals(14);
  initGalleryLightbox();
});

/* 1. Ano atual no rodapé */
function setCurrentYear() {
  const yearEl = document.getElementById('ano');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* 2. Menu mobile */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

/* 3. Animação de entrada */
function initRevealOnScroll() {
  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
}

/* 4. Pétalas caindo no topo */
function createPetals(amount) {
  const hero = document.querySelector('.hero');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!hero || reduceMotion) return;

  for (let i = 0; i < amount; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.setAttribute('aria-hidden', 'true');
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${8 + Math.random() * 8}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;
    petal.style.scale = `${0.6 + Math.random() * 0.8}`;
    hero.appendChild(petal);
  }
}

/* 5. Galeria: foto ampliada */
function initGalleryLightbox() {
  const dialog = document.getElementById('lightbox');
  // Só os itens que já têm foto (os "Foto em breve" ficam de fora)
  const items = [...document.querySelectorAll('.gallery__item')].filter(item => item.querySelector('img'));
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const img = dialog.querySelector('.lightbox__img');
  const caption = dialog.querySelector('.lightbox__caption');

  const open = item => {
    const photo = item.querySelector('img');
    if (!photo) return;
    img.src = photo.src;
    img.alt = photo.alt;
    caption.textContent = item.querySelector('figcaption')?.textContent || '';
    dialog.showModal();
  };

  items.forEach(item => {
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.addEventListener('click', () => open(item));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); }
    });
  });

  dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
  // Clicar fora da foto (no fundo escuro) também fecha
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
}
