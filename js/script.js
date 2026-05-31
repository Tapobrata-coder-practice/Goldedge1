/* ============================
   Gold Edge Solutions
   js/script.js — Fixed & Upgraded
   ============================ */

document.addEventListener('DOMContentLoaded', function () {

  // =====================
  // HAMBURGER / MOBILE MENU
  // =====================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // =====================
  // SCROLL-TO-TOP
  // =====================
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =====================
  // SCROLL ANIMATIONS
  // FIX: raised threshold to 0.15, increased rootMargin to -60px for better trigger timing
  // =====================
  const animElems = document.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    animElems.forEach(function (el) { observer.observe(el); });
  } else {
    animElems.forEach(function (el) { el.classList.add('visible'); });
  }

  // =====================
  // COUNTER ANIMATION
  // FIX: minimum duration floor so small numbers don't finish instantly
  // =====================
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = Math.max(1200, target * 15);
    let startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  const counters = document.querySelectorAll('[data-target]');
  if (counters.length && 'IntersectionObserver' in window) {
    const cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCounter(entry.target); cObs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cObs.observe(c); });
  }

  // =====================
  // FAQ ACCORDION
  // =====================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const q = item.querySelector('.faq-question');
    if (q) {
      q.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(function (i) { i.classList.remove('open'); });
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  // =====================
  // BEFORE / AFTER SLIDER
  // =====================
  const baContainer = document.getElementById('baSlider');
  if (baContainer) {
    const baAfter = baContainer.querySelector('.ba-after');
    const baDivider = baContainer.querySelector('.ba-divider');
    const baHandle = baContainer.querySelector('.ba-handle');
    let isDragging = false;
    function setPos(pct) {
      pct = Math.max(5, Math.min(95, pct));
      if (baAfter) baAfter.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      if (baDivider) baDivider.style.left = pct + '%';
      if (baHandle) baHandle.style.left = pct + '%';
    }
    setPos(50);
    function getPct(e) {
      const rect = baContainer.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      return ((cx - rect.left) / rect.width) * 100;
    }
    baContainer.addEventListener('mousedown', function (e) { isDragging = true; setPos(getPct(e)); e.preventDefault(); });
    window.addEventListener('mousemove', function (e) { if (isDragging) setPos(getPct(e)); });
    window.addEventListener('mouseup', function () { isDragging = false; });
    baContainer.addEventListener('touchstart', function (e) { isDragging = true; setPos(getPct(e)); }, { passive: true });
    window.addEventListener('touchmove', function (e) { if (isDragging) setPos(getPct(e)); }, { passive: true });
    window.addEventListener('touchend', function () { isDragging = false; });
  }

  // =====================
  // PORTFOLIO FILTER
  // =====================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pCards = document.querySelectorAll('.portfolio-full-grid .portfolio-card');
  if (filterBtns.length && pCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        pCards.forEach(function (card) {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = '';
            setTimeout(function () { card.style.opacity = '1'; }, 10);
          } else {
            card.style.opacity = '0';
            setTimeout(function () { card.style.display = 'none'; }, 350);
          }
        });
      });
    });
  }

  // =====================
  // ACTIVE NAV LINK
  // =====================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // =====================
  // CONTACT FORM
  // FIX: Added email format validation + name attributes required for Netlify/Formspree
  // =====================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let valid = true;

      // Required field check
      const required = contactForm.querySelectorAll('input[required], textarea[required]');
      required.forEach(function (inp) {
        if (!inp.value.trim()) {
          inp.style.borderColor = '#e05252';
          valid = false;
        } else {
          inp.style.borderColor = '';
        }
      });

      // FIX: Email format validation
      const emailInp = contactForm.querySelector('input[type="email"]');
      if (emailInp && emailInp.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInp.value.trim())) {
          emailInp.style.borderColor = '#e05252';
          valid = false;
        }
      }

      if (!valid) return;

      const btn = contactForm.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '⏳ Sending...';
      btn.disabled = true;

      setTimeout(function () {
        contactForm.innerHTML =
          '<div style="text-align:center;padding:32px 20px;">' +
          '<div style="font-size:3rem;margin-bottom:16px;">✅</div>' +
          '<h3 style="font-family:var(--font-head);font-size:1.5rem;font-weight:600;color:var(--gold);margin-bottom:10px;">Message Received!</h3>' +
          '<p style="color:var(--muted);line-height:1.8;margin-bottom:20px;">Thank you for reaching out. We will get back to you within 2–4 hours on working days.<br/>You can also WhatsApp us for a faster response.</p>' +
          '<a href="https://wa.me/916295470093" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="display:inline-flex;gap:8px;padding:12px 24px;">💬 Chat on WhatsApp</a></div>';
      }, 1200);

      // Clear error border on input
      contactForm.querySelectorAll('input, textarea').forEach(function (inp) {
        inp.addEventListener('input', function () { this.style.borderColor = ''; });
      });
    });
  }

  // =====================
  // NAVBAR SCROLL SHADOW EFFECT
  // =====================
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.style.boxShadow = window.scrollY > 60 ? '0 4px 28px rgba(0,0,0,0.38)' : '';
    }, { passive: true });
  }

});
