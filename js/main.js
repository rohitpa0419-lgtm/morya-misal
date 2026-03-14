/**
 * MORYA MISAL - Main JavaScript
 * Premium animations, interactions, and UX enhancements
 */

'use strict';

// ============================================================
// UTILITY: DOM Selector
// ============================================================
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

// ============================================================
// LOADER
// ============================================================
function initLoader() {
  const loader = $('#loader');
  if (!loader) return;

  // Hide loader after animation completes
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger entrance animations after load
    initHeroParticles();
    initCounters();
  }, 2400);

  document.body.style.overflow = 'hidden';
}

// ============================================================
// SCROLL PROGRESS BAR
// ============================================================
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollTop / docHeight;
    bar.style.transform = `scaleX(${progress})`;
  }, { passive: true });
}

// ============================================================
// NAVBAR
// ============================================================
function initNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');
  if (!navbar) return;

  // Scroll behavior
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close on link click
    $$('.nav-link', navLinks).forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });
  }

  // Active link on scroll
  const sections = $$('section[id]');
  const updateActiveLink = () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = $(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          $$('.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  };
  window.addEventListener('scroll', updateActiveLink, { passive: true });
}

// ============================================================
// HERO PARTICLES
// ============================================================
function initHeroParticles() {
  const container = $('#heroParticles');
  if (!container) return;

  const icons = ['🌶️', '🍛', '🔥', '✨', '⭐', '🫙'];
  const particleCount = window.innerWidth < 768 ? 8 : 15;

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 6 + 4}px;
      height: ${Math.random() * 6 + 4}px;
      animation-duration: ${Math.random() * 8 + 6}s;
      animation-delay: ${Math.random() * 5}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }

  // Floating emoji icons
  const heroSection = $('.hero');
  if (heroSection) {
    const floatWrap = document.createElement('div');
    floatWrap.className = 'floating-icons-wrap';
    heroSection.appendChild(floatWrap);

    icons.forEach((icon, idx) => {
      const el = document.createElement('div');
      el.className = 'float-icon';
      el.textContent = icon;
      el.style.cssText = `
        left: ${10 + idx * 14}%;
        animation-duration: ${Math.random() * 10 + 12}s;
        animation-delay: ${Math.random() * 8}s;
        font-size: ${Math.random() * 1.5 + 1.5}rem;
      `;
      floatWrap.appendChild(el);
    });
  }
}

// ============================================================
// PARALLAX HERO
// ============================================================
function initParallax() {
  const hero = $('.hero');
  if (!hero) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        // Only apply parallax if not a touch/mobile device
        if (window.innerWidth > 768) {
          hero.style.backgroundPositionY = `${scrollY * 0.35}px`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ============================================================
// COUNTERS
// ============================================================
function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.round(current);
      if (current >= target) {
        clearInterval(timer);
        el.textContent = target;
      }
    }, duration / steps);
  };

  // Intersection observer for counters
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// ============================================================
// BUTTON RIPPLE EFFECT
// ============================================================
function initRipple() {
  $$('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ============================================================
// BACK TO TOP
// ============================================================
function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================
// SWIPER - REVIEWS
// ============================================================
function initSwiper() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.reviews-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.reviews-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.reviews-next',
      prevEl: '.reviews-prev',
    },
    breakpoints: {
      640: { slidesPerView: 1, spaceBetween: 20 },
      768: { slidesPerView: 2, spaceBetween: 24 },
      1024: { slidesPerView: 3, spaceBetween: 28 },
    },
    grabCursor: true,
    effect: 'slide',
  });
}

// ============================================================
// GLIGHTBOX
// ============================================================
function initLightbox() {
  if (typeof GLightbox === 'undefined') return;

  // Main gallery
  GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    zoomable: true,
    openEffect: 'zoom',
    closeEffect: 'fade',
    slideEffect: 'slide',
  });

  // Menu gallery
  GLightbox({
    selector: '.glightbox-menu',
    touchNavigation: true,
    loop: true,
    zoomable: true,
    openEffect: 'zoom',
    closeEffect: 'fade',
  });
}

// ============================================================
// AOS INIT
// ============================================================
function initAOS() {
  if (typeof AOS === 'undefined') return;
  AOS.init({
    duration: 750,
    once: true,
    easing: 'ease-out-cubic',
    offset: 80,
    delay: 0,
  });
}

// ============================================================
// SMOOTH SCROLL
// ============================================================
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = $(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = $('#navbar')?.offsetHeight || 70;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });
}

// ============================================================
// DISH CARD 3D TILT
// ============================================================
function initCardTilt() {
  if (window.innerWidth < 768) return;

  $$('.dish-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `
        translateY(-8px)
        rotateY(${x * 6}deg)
        rotateX(${-y * 4}deg)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
}

// ============================================================
// WHY CARD HOVER EFFECT
// ============================================================
function initWhyCards() {
  $$('.why-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.why-icon');
      if (icon) {
        icon.style.transform = 'scale(1.2) rotate(-5deg)';
        icon.style.transition = 'transform 0.3s ease';
        setTimeout(() => {
          icon.style.transform = '';
        }, 600);
      }
    });
  });
}

// ============================================================
// MOBILE BAR SHOW/HIDE ON SCROLL
// ============================================================
function initMobileBar() {
  const bar = $('#mobileBar');
  if (!bar) return;
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > lastScroll + 5 && current > 200) {
      bar.style.transform = 'translateY(100%)';
      bar.style.transition = 'transform 0.3s ease';
    } else if (current < lastScroll - 5) {
      bar.style.transform = 'translateY(0)';
    }
    lastScroll = current;
  }, { passive: true });
}

// ============================================================
// LAZY IMAGE OBSERVER
// ============================================================
function initLazyImages() {
  const images = $$('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('img-loading');
          observer.unobserve(entry.target);
        }
      });
    });
    images.forEach(img => {
      img.classList.add('img-loading');
      observer.observe(img);
      img.addEventListener('load', () => img.classList.remove('img-loading'));
    });
  }
}

// ============================================================
// GALLERY FILTER HOVER LABELS
// ============================================================
function initGallery() {
  $$('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.querySelector('img')?.style && (item.querySelector('img').style.transform = 'scale(1.06)');
    });
    item.addEventListener('mouseleave', () => {
      if (item.querySelector('img')) item.querySelector('img').style.transform = '';
    });
  });
}

// ============================================================
// MENU CARD DOWNLOAD OPTION
// ============================================================
function initMenuActions() {
  // Add download hint (functional when menu has actual images)
  $$('.menu-card').forEach(card => {
    card.setAttribute('title', 'Click to view menu fullscreen');
  });
}

// ============================================================
// ANNOUNCEMENT STRIP (optional)
// ============================================================
function initAnnouncementCheck() {
  // Could be extended to fetch real-time data
  console.log('%c🍛 Morya Misal - Kalwa', 'color: #FF6B00; font-size: 1.5rem; font-weight: bold;');
  console.log('%cAuthentic Maharashtrian Food | Parsik Nagar, Kalwa, Thane', 'color: #F5B800;');
}

// ============================================================
// HERO TEXT TYPEWRITER EFFECT
// ============================================================
function initTypewriter() {
  const subtitle = $('.hero-subtitle');
  if (!subtitle) return;
  const text = subtitle.textContent;
  subtitle.textContent = '';
  subtitle.style.borderRight = '2px solid rgba(255,255,255,0.8)';

  let i = 0;
  const type = () => {
    if (i < text.length) {
      subtitle.textContent += text.charAt(i);
      i++;
      setTimeout(type, 45);
    } else {
      // Remove cursor after typing
      setTimeout(() => {
        subtitle.style.borderRight = 'none';
      }, 1500);
    }
  };

  setTimeout(type, 1800); // Start after hero entrance
}

// ============================================================
// PERFORMANCE: RequestAnimationFrame wrapper
// ============================================================
function onRAF(fn) {
  return (...args) => requestAnimationFrame(() => fn(...args));
}

// ============================================================
// INIT ALL
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initScrollProgress();
  initNavbar();
  initParallax();
  initRipple();
  initBackToTop();
  initSmoothScroll();
  initMobileBar();
  initLazyImages();
  initGallery();
  initMenuActions();
  initAnnouncementCheck();

  // Wait for CDN libraries
  window.addEventListener('load', () => {
    initAOS();
    initSwiper();
    initLightbox();
    initCardTilt();
    initWhyCards();
    initTypewriter();
    initCounters();

    // Refresh AOS after all content loaded
    if (typeof AOS !== 'undefined') {
      setTimeout(() => AOS.refresh(), 300);
    }
  });
});

// ============================================================
// HANDLE ORIENTATION CHANGE
// ============================================================
window.addEventListener('orientationchange', () => {
  setTimeout(() => {
    if (typeof AOS !== 'undefined') AOS.refresh();
  }, 400);
});

// ============================================================
// PERFORMANCE: Passive scroll listeners
// ============================================================
// All scroll listeners already use { passive: true }

// ============================================================
// SERVICE WORKER REGISTRATION (optional - for PWA)
// ============================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment to enable PWA:
    // navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
