/* =====================================================
   IGOR NAKAMURA — SITE PROFISSIONAL
   JavaScript: Navbar, Scroll Animations, Mobile Menu, Edit Mode
   ===================================================== */

// ===== EDIT MODE STATE =====
let isEditMode = false;

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScroll = currentScroll;
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);

    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

function closeMobile() {
  if (mobileMenu) {
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
}

document.addEventListener('click', (e) => {
  if (hamburger && !hamburger.contains(e.target) && mobileMenu && !mobileMenu.contains(e.target)) {
    closeMobile();
  }
});

// ===== EDIT MODE TOGGLE =====
const toggleEditBtn = document.getElementById('toggleEditBtn');
const exportBtn = document.getElementById('exportBtn');

if (toggleEditBtn) {
  toggleEditBtn.addEventListener('click', function() {
    isEditMode = !isEditMode;
    
    if (isEditMode) {
      enableEditMode();
      this.classList.add('active');
      this.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg><span>Salvar Alterações</span>';
    } else {
      disableEditMode();
      this.classList.remove('active');
      this.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg><span>Editar Conteúdo</span>';
    }
  });
}

function enableEditMode() {
  document.body.classList.add('edit-mode');
  
  // Seleciona todos os elementos de texto editáveis
  const editableElements = document.querySelectorAll(
    'h1, h2, h3, h4, h5, h6, p, li, blockquote, span'
  );
  
  editableElements.forEach(el => {
    // Pula elementos dentro de nav, footer controls, e links
    const isInNav = el.closest('nav') || el.closest('.nav-header');
    const isInControls = el.closest('.edit-controls');
    const isInFooter = el.closest('footer');
    const isLink = el.closest('a');
    
    // Pula elementos que não devem ser editados
    if (!isInNav && !isInControls && !isInFooter && !isLink) {
      el.classList.add('editable');
      el.setAttribute('contenteditable', 'true');
    }
  });

  // Previne navegação de links enquanto edita
  document.querySelectorAll('a').forEach(link => {
    if (!link.closest('.edit-controls')) {
      link.addEventListener('click', preventLinkClick);
    }
  });
}

function disableEditMode() {
  document.body.classList.remove('edit-mode');
  
  // Remove contentEditable de todos os elementos
  document.querySelectorAll('[contenteditable="true"]').forEach(el => {
    el.removeAttribute('contenteditable');
    el.classList.remove('editable');
  });
}

function preventLinkClick(e) {
  if (isEditMode) {
    e.preventDefault();
  }
}

// ===== EXPORT FUNCTIONALITY =====
if (exportBtn) {
  exportBtn.addEventListener('click', function() {
    // Garante que saímos do modo de edição antes de exportar
    if (isEditMode) {
      toggleEditBtn.click();
    }

    // Cria um clone do documento
    const clone = document.cloneNode(true);
    
    // Remove edit controls do clone
    const editControls = clone.querySelector('#editControls');
    if (editControls) {
      editControls.remove();
    }
    
    // Remove atributos contentEditable
    clone.querySelectorAll('[contenteditable]').forEach(el => {
      el.removeAttribute('contenteditable');
    });
    
    // Remove classes de edição
    clone.body.classList.remove('edit-mode');
    clone.querySelectorAll('.editable').forEach(el => {
      el.classList.remove('editable');
    });
    
    // Abre em nova janela
    const printWindow = window.open('', '', 'width=1200,height=800');
    printWindow.document.write(clone.documentElement.outerHTML);
    printWindow.document.close();
    
    // Auto-print após delay
    setTimeout(() => {
      printWindow.print();
    }, 250);
  });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function initAnimations() {
  const animatables = [
    '.service-card',
    '.met-card',
    '.portfolio-card',
    '.dif-card',
    '.sobre-text',
    '.sobre-visual',
    '.contato-card',
    '.contato-info',
    '.section-title',
    '.section-label',
    '.section-subtitle',
    '.hero-badge',
    '.hero-name',
    '.hero-title',
    '.hero-tagline',
    '.hero-ctas',
    '.portfolio-note',
    '.sobre-stats'
  ];

  animatables.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add('fade-in');
      el.dataset.delay = index * 80;
      observer.observe(el);
    });
  });
}

// ===== SMOOTH ANCHOR SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  });
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

function updateActiveNav() {
  const scrollPos = window.pageYOffset + navbar.offsetHeight + 40;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ===== CTA TRACKING =====
document.querySelectorAll('[data-track]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const track = btn.dataset.track;
    console.log(`CTA clicked: ${track}`);
  });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  // Ctrl+S para sair do modo de edição
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    if (isEditMode && toggleEditBtn) {
      toggleEditBtn.click();
    }
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  updateActiveNav();

  setTimeout(() => {
    document.querySelectorAll('.hero .fade-in').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 120);
    });
  }, 100);
});
