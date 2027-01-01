/**
 * MEDI ALPHA PLUS — 法人向け尿検査キット LP
 * main.js
 */

'use strict';

/* ==============================
   DOM Ready
   ============================== */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initRevealOnScroll();
  initFAQ();
  initPricingTabs();
  initProductThumbs();
  initCounters();

  initSPStickyCTA();
  initModalClose();
  initCompareBarAnimation();
});

/* ==============================
   Header: Scroll & Active Nav
   ============================== */
function initHeader() {
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.header-nav a:not(.nav-company)');
  const sections = Array.from(navLinks).map(link => {
    const href = link.getAttribute('href');
    return href && href.startsWith('#') ? document.querySelector(href) : null;
  });

  const onScroll = () => {
    // Scrolled shadow
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active nav highlight
    const scrollY = window.scrollY + 120;
    sections.forEach((section, i) => {
      if (!section) return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(l => l.classList.remove('active'));
        navLinks[i].classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==============================
   Mobile Menu
   ============================== */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('headerNav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.classList.toggle('open');
    nav.classList.toggle('mobile-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on nav link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      nav.classList.remove('mobile-open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !nav.contains(e.target)) {
      toggle.classList.remove('open');
      nav.classList.remove('mobile-open');
    }
  });
}

/* ==============================
   Reveal on Scroll
   ============================== */
function initRevealOnScroll() {
  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on sibling index
        const siblings = Array.from(entry.target.parentElement?.children || []);
        const siblingReveal = siblings.filter(s => s.classList.contains('reveal'));
        const delay = siblingReveal.indexOf(entry.target) * 80;

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ==============================
   FAQ Accordion
   ============================== */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;

    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(fi => fi.classList.remove('open'));

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* ==============================
   Pricing Tabs
   ============================== */
function initPricingTabs() {
  const tabs = document.querySelectorAll('.ptab');
  const panes = document.querySelectorAll('.pricing-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('ptab-active'));
      tab.classList.add('ptab-active');

      panes.forEach(pane => {
        if (pane.id === `tab-${target}`) {
          pane.classList.remove('hidden');
        } else {
          pane.classList.add('hidden');
        }
      });
    });
  });
}

/* ==============================
   Product Thumbs
   ============================== */
function initProductThumbs() {
  const thumbs = document.querySelectorAll('.product-thumb');
  const mainImg = document.getElementById('productMainImg');
  const labelRow = document.getElementById('labelRow');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      const newSrc = thumb.dataset.img;
      const isLabel = thumb.dataset.label === 'label';

      if (mainImg && newSrc) {
        mainImg.style.opacity = '0';
        mainImg.style.transition = 'opacity 0.25s';
        setTimeout(() => {
          mainImg.src = newSrc;
          mainImg.style.opacity = '1';
        }, 150);
      }

      if (labelRow) {
        labelRow.style.opacity = isLabel ? '1' : '0.35';
      }
    });
  });
}

/* ==============================
   Counter Animation
   ============================== */
function initCounters() {
  const counters = document.querySelectorAll('.counter');

  if (!('IntersectionObserver' in window)) {
    counters.forEach(el => {
      el.textContent = el.dataset.target;
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimal = parseInt(el.dataset.decimal || '0');
  const duration = 1800;
  const start = performance.now();

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = eased * target;

    el.textContent = decimal > 0
      ? value.toFixed(decimal)
      : Math.floor(value).toString();

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = decimal > 0 ? target.toFixed(decimal) : target.toString();
    }
  };

  requestAnimationFrame(step);
}

/* ==============================
   Compare Bar Animation
   ============================== */
function initCompareBarAnimation() {
  const bars = document.querySelectorAll('.compare-bar');

  bars.forEach(bar => {
    const targetWidth = bar.style.width || '100%';
    bar.style.width = '0%';
    bar.style.transition = 'none';

    if (!('IntersectionObserver' in window)) {
      bar.style.width = targetWidth;
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            bar.style.transition = 'width 1.2s ease';
            bar.style.width = targetWidth;
          }, 200);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(bar);
  });
}

/* ==============================
   Form Handling
   ============================== */
function initModalClose() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  if (!overlay) return;

  const close = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* ==============================
   SP Sticky CTA
   ============================== */
function initSPStickyCTA() {
  const hero = document.getElementById('top');
  const stickyCta = document.getElementById('spStickyCta');

  if (!stickyCta || !hero) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        stickyCta.style.display = 'flex';
      } else {
        stickyCta.style.display = 'none';
      }
    });
  }, { threshold: 0 });

  observer.observe(hero);
}

/* ==============================
   Smooth Scroll (enhanced)
   ============================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const headerHeight = document.getElementById('header')?.offsetHeight || 68;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// MAP LP events v1. A link click is not a submitted form.
(() => {
  const site = 'kit';
  // Only dedicated secondary Google Ads actions may be mapped here.
  const secondaryLabels = {};
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const url = new URL(link.href);
    let action;
    if (url.protocol === 'tel:') action = 'phone_click';
    else if (url.protocol !== 'https:') return;
    else if (url.hostname === 'lin.ee') action = 'line_click';
    else if (url.hostname === 'medialphaplus.myshopify.com') {
      if (url.pathname.startsWith('/pages/')) action = site === 'recruit' ? 'apply_open' : 'quote_open';
      if (url.pathname.startsWith('/products/')) action = 'product_open';
    }
    if (!action || typeof window.gtag !== 'function') return;
    window.gtag('event', 'map_' + site + '_' + action, {lp_site: site, lp_action: action});
    const label = secondaryLabels[action];
    if (label && /^[a-zA-Z0-9_-]+$/.test(label)) {
      window.gtag('event', 'conversion', {send_to: 'AW-16540234234/' + label});
    }
  }, true);
})();
