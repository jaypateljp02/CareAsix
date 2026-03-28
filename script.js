/* ===================================
   CARE AXIS — JavaScript v3
   Glassmorphism dropdown, Scroll effects, Fade-in
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Sticky Navbar Shadow ----------
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // ---------- Mobile Menu — Glassmorphism Dropdown ----------
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      if (isOpen) {
        mobileMenu.classList.add('open');
        // Animate entrance
        requestAnimationFrame(() => {
          mobileMenu.style.transform = 'translateY(0)';
          mobileMenu.style.opacity = '1';
        });
      } else {
        mobileMenu.style.transform = 'translateY(-10px)';
        mobileMenu.style.opacity = '0';
        setTimeout(() => {
          mobileMenu.classList.remove('open');
        }, 300);
      }
    });

    // Close on link click
    mobileMenu.querySelectorAll('.navbar__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.style.transform = 'translateY(-10px)';
        mobileMenu.style.opacity = '0';
        setTimeout(() => mobileMenu.classList.remove('open'), 300);
      });
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        hamburger.classList.remove('open');
        mobileMenu.style.transform = 'translateY(-10px)';
        mobileMenu.style.opacity = '0';
        setTimeout(() => mobileMenu.classList.remove('open'), 300);
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('open') &&
          !mobileMenu.contains(e.target) &&
          !hamburger.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.style.transform = 'translateY(-10px)';
        mobileMenu.style.opacity = '0';
        setTimeout(() => mobileMenu.classList.remove('open'), 300);
      }
    });
  }

  // ---------- Fade-in on Scroll (Intersection Observer) ----------
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Math.min(entry.boundingClientRect.left / 8, 200);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    });

    fadeElements.forEach(el => observer.observe(el));
  } else {
    fadeElements.forEach(el => el.classList.add('visible'));
  }

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = navbar ? navbar.offsetHeight : 0;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - navH - 20,
          behavior: 'smooth'
        });
      }
    });
  });

});
