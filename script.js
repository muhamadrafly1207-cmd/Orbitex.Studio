// Automatic copyright year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Sticky navbar effect on scroll
const navbar = document.getElementById('navbar');
if (navbar) {
  const updateNavbar = () => {
    const isScrolled = window.scrollY > 14;
    navbar.classList.toggle('border-nebula-navy/10', isScrolled);
    navbar.classList.toggle('bg-white/90', isScrolled);
    navbar.classList.toggle('shadow-sm', isScrolled);
    navbar.classList.toggle('border-transparent', !isScrolled);
    navbar.classList.toggle('bg-white/70', !isScrolled);
  };

  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });
}

// Mobile navigation drawer toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconMenuOpen = document.getElementById('icon-menu-open');
const iconMenuClose = document.getElementById('icon-menu-close');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function setMobileMenuOpen(open) {
  if (!mobileMenu || !mobileMenuBtn) return;
  mobileMenu.classList.toggle('hidden', !open);
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  if (iconMenuOpen && iconMenuClose) {
    iconMenuOpen.classList.toggle('hidden', open);
    iconMenuClose.classList.toggle('hidden', !open);
  }
}

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    const currentlyHidden = mobileMenu.classList.contains('hidden');
    setMobileMenuOpen(currentlyHidden);
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });
}

// Project screenshot lightbox data (exact case-sensitive filenames)
const projects = [
  {
    title: 'Toko Pak Edi',
    tag: 'E-Commerce UI',
    url: 'tokopakedi.ui',
    src: 'Tokopakedi.jpeg',
    alt: 'Screenshot UI Toko Pak Edi — E-Commerce UI Practice',
    desc: 'Latihan katalog toko online bernuansa santai: banner promo, filter kategori, search bar, dan kartu produk unik.',
    liveUrl: 'https://muhamadrafly1207-cmd.github.io/Tokopakedi/',
  },
  {
    title: 'FesnuK',
    tag: 'Social UI',
    url: 'fesnuk.social',
    src: 'FesnuK.jpeg',
    alt: 'Screenshot UI FesnuK — Social Platform UI Study',
    desc: 'Studi tampilan platform sosial lengkap dari feed postingan, status composer, navigasi sidebar, sampai form login.',
  },
  {
    title: 'ValzzCoffeShop',
    tag: 'Ordering UI',
    url: 'valzzcoffeshop.app',
    src: 'ValzzCoffeShop.jpeg',
    alt: 'Screenshot UI ValzzCoffeShop — Cafe Ordering UI',
    desc: 'Interface pemesanan cafe dengan katalog kopi dan pastry, kontrol jumlah item, serta panel ringkasan pesanan.',
  },
  {
    title: 'RapszzTore',
    tag: 'Game Top-Up UI',
    url: 'rapzzstore.id',
    src: 'RapzzStrore.jpeg',
    alt: 'Screenshot UI RapszzTore — Game Top-Up UI',
    desc: 'Konsep web top-up game dengan banner promo, kolom pencarian cepat, dan grid kartu game populer.',
  },
];

// Lightbox modal logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxTag = document.getElementById('lightbox-tag');
const lightboxUrl = document.getElementById('lightbox-url');
const lightboxDesc = document.getElementById('lightbox-desc');
const lightboxLiveLink = document.getElementById('lightbox-live-link');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const triggers = document.querySelectorAll('[data-lightbox-index]');

let activeIndex = 0;
let lastFocusedEl = null;

function renderLightbox(index) {
  const safeIndex = ((index % projects.length) + projects.length) % projects.length;
  activeIndex = safeIndex;
  const project = projects[safeIndex];

  if (lightboxImg) {
    lightboxImg.src = project.src;
    lightboxImg.alt = project.alt;
  }
  if (lightboxTitle) lightboxTitle.textContent = project.title;
  if (lightboxTag) lightboxTag.textContent = project.tag;
  if (lightboxUrl) lightboxUrl.textContent = project.url;
  if (lightboxDesc) lightboxDesc.textContent = project.desc;
  if (lightboxLiveLink) {
    if (project.liveUrl) {
      lightboxLiveLink.href = project.liveUrl;
      lightboxLiveLink.classList.remove('hidden');
      lightboxLiveLink.classList.add('inline-flex');
    } else {
      lightboxLiveLink.removeAttribute('href');
      lightboxLiveLink.classList.add('hidden');
      lightboxLiveLink.classList.remove('inline-flex');
    }
  }
  if (lightboxCounter) lightboxCounter.textContent = `${safeIndex + 1} / ${projects.length}`;
}

function openLightbox(index, triggerEl) {
  if (!lightbox) return;
  lastFocusedEl = triggerEl || document.activeElement;
  renderLightbox(index);
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('overflow-hidden');
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox || !lightbox.classList.contains('is-open')) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('overflow-hidden');
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

triggers.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number.parseInt(btn.getAttribute('data-lightbox-index') || '0', 10);
    openLightbox(idx, btn);
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', () => renderLightbox(activeIndex - 1));
}

if (lightboxNext) {
  lightboxNext.addEventListener('click', () => renderLightbox(activeIndex + 1));
}

if (lightbox) {
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (!lightbox || !lightbox.classList.contains('is-open')) return;

  if (event.key === 'Escape') {
    closeLightbox();
  } else if (event.key === 'ArrowLeft') {
    renderLightbox(activeIndex - 1);
  } else if (event.key === 'ArrowRight') {
    renderLightbox(activeIndex + 1);
  }
});
