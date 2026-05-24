// ─────────────────────────── MENU TOGGLE ─────────────────────────── //

const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('show');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (mainNav.classList.contains('show')) {
      mainNav.classList.remove('show');
    }
  });
});

// ─────────────────────────── SCROLL ANIMATIONS & ACTIVE LINKS ─────────────────────────── //

const sections = document.querySelectorAll('section[id]');
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Ativa animação de aparecer
      entry.target.classList.add('visible');
      
      // Atualiza link ativo na navegação
      const sectionId = entry.target.getAttribute('id');
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    } else {
      // Remove a classe visible quando sai do viewport (opcional)
      entry.target.classList.remove('visible');
    }
  });
}, observerOptions);

sections.forEach((section) => {
  section.classList.add('section-animate');
  sectionObserver.observe(section);
});

// ─────────────────────────── SMOOTH ANCHOR BEHAVIOR ─────────────────────────── //

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href !== '#') {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ─────────────────────────── HEADER BACKGROUND ON SCROLL ─────────────────────── //

const topbar = document.querySelector('.topbar');
const updateHeaderStyle = () => {
  if (window.scrollY > 50) {
    topbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.06)';
  } else {
    topbar.style.boxShadow = 'none';
  }
};

window.addEventListener('scroll', updateHeaderStyle, { passive: true });
updateHeaderStyle();

// ─────────────────────────── KEYBOARD NAVIGATION ─────────────────────────── //

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mainNav.classList.contains('show')) {
    mainNav.classList.remove('show');
    menuToggle.focus();
  }
});

