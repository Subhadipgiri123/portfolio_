'use strict';

const Animations = {
  init() {
    this.initScrollReveal();
    this.initScrollProgress();
    this.initStatCounters();
    if (!Utils.prefersReducedMotion() && Utils.hasHover() && !Utils.isMobile()) {
      this.initProjectTilt();
      this.initSpotlight();
    }
  },

  initScrollReveal() {
    if (Utils.prefersReducedMotion()) {
      document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
      return;
    }
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.getAttribute('data-reveal-delay') || '0', 10);
          setTimeout(() => entry.target.classList.add('is-visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    items.forEach(item => observer.observe(item));
  },

  initStatCounters() {
    if (Utils.prefersReducedMotion()) return;
    const els = document.querySelectorAll('[data-count-to], [data-count-decimal]');
    if (!els.length) return;

    const animateValue = (el) => {
      const isDecimal = el.hasAttribute('data-count-decimal');
      const target = parseFloat(el.getAttribute(isDecimal ? 'data-count-decimal' : 'data-count-to'));
      const pad = parseInt(el.getAttribute('data-count-pad') || '0', 10);
      const start = isDecimal ? 5.0 : Math.max(0, target > 100 ? target - 24 : 0);
      const duration = 850;
      const startTime = performance.now();

      const step = (now) => {
        const t = Utils.clamp((now - startTime) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Utils.lerp(start, target, eased);
        if (isDecimal) {
          el.textContent = val.toFixed(2);
        } else {
          const rounded = Math.round(val);
          el.textContent = pad > 0 ? String(rounded).padStart(pad, '0') : String(rounded);
        }
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateValue(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    els.forEach(el => observer.observe(el));
  },

  initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Utils.clamp(scrollTop / docHeight, 0, 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  },

  initProjectTilt() {
    const cards = document.querySelectorAll('[data-tilt]');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${Utils.clamp(-y * 5, -5, 5)}deg) rotateY(${Utils.clamp(x * 5, -5, 5)}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  },

  initSpotlight() {
    const targets = document.querySelectorAll('[data-spotlight]');
    targets.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }
};
