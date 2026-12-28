'use strict';

const Hero = {
  roles: ['LARAVEL & PHP', 'AI GOAL COMMERCE', 'MYSQL ARCHITECT', 'FULL-STACK SYSTEMS'],
  roleIndex: 0,

  init() {
    this.runLoadSequence();
    this.initStudioSwitch();
    if (!Utils.prefersReducedMotion()) {
      this.initRoleRotator();
    }
    if (Utils.hasHover() && !Utils.isMobile()) {
      this.initMagneticButtons();
    }
  },

  runLoadSequence() {
    const items = document.querySelectorAll('.reveal-item');
    if (Utils.prefersReducedMotion()) {
      items.forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
      return;
    }
    items.forEach(el => {
      const delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
      setTimeout(() => el.classList.add('is-revealed'), delay);
    });
  },

  initRoleRotator() {
    const el = document.getElementById('hero-typed-role');
    if (!el) return;
    setInterval(() => {
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      el.style.opacity = '0.35';
      setTimeout(() => {
        el.textContent = this.roles[this.roleIndex];
        el.style.opacity = '1';
      }, 160);
    }, 2800);
  },

  initStudioSwitch() {
    const buttons = document.querySelectorAll('[data-hero-view]');
    const card = document.querySelector('.hero__visual-card');
    const visualPane = document.getElementById('hero-pane-visual');
    const codePane = document.getElementById('hero-pane-code');
    if (!buttons.length || !visualPane || !codePane) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-hero-view');
        const isCode = mode === 'code';

        buttons.forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        if (card) card.classList.toggle('is-code-mode', isCode);
        visualPane.classList.toggle('is-active', !isCode);
        visualPane.setAttribute('aria-hidden', isCode ? 'true' : 'false');
        codePane.classList.toggle('is-active', isCode);
        codePane.setAttribute('aria-hidden', isCode ? 'false' : 'true');
      });
    });
  },

  initMagneticButtons() {
    document.querySelectorAll('[data-magnetic]').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
};
