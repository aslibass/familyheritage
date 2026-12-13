// Scroll Reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Active Nav Link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const chapterBar = document.getElementById('chapter-bar');
      if (chapterBar) {
        const heading = entry.target.querySelector('h2');
        if (entry.target.id === 'top' || !heading) {
          chapterBar.classList.remove('is-shown');
        } else {
          chapterBar.textContent = heading.textContent;
          chapterBar.classList.add('is-shown');
        }
      }
      const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sections.forEach(section => navObserver.observe(section));

// Mobile Nav Toggle
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-links');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', navList.classList.contains('active'));
  });

  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navList.classList.remove('active'));
  });
}

// Smooth Scroll with nav offset
function smoothScrollTo(target) {
  const offset = 64;
  const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) { e.preventDefault(); smoothScrollTo(target); }
  });
});

// Hero scroll indicator
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
  scrollIndicator.addEventListener('click', () => {
    const about = document.getElementById('about');
    if (about) smoothScrollTo(about);
  });
}

// Photo Lightbox
document.querySelectorAll('.gallery-img').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox active';
    overlay.innerHTML = `
      <button class="close" aria-label="Close">&times;</button>
      <img src="${img.src}" alt="${img.alt}">
      <p class="lightbox-caption">${img.closest('.gallery-item').querySelector('.gallery-caption').textContent}</p>
    `;
    document.body.appendChild(overlay);
    document.body.classList.add('lightbox-open');

    const close = () => { overlay.remove(); document.body.classList.remove('lightbox-open'); };
    overlay.querySelector('.close').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }, { once: true });
  });
});

// Back to top: appears once the reader has scrolled a long way
const toTop = document.getElementById('to-top');
if (toTop) {
  const toggleTop = () => toTop.classList.toggle('is-shown', window.scrollY > 1400);
  window.addEventListener('scroll', toggleTop, { passive: true });
  toggleTop();
}
