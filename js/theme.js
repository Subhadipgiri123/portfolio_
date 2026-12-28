'use strict';

const ThemeManager = {
  theme: 'dark',

  init() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      this.theme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      this.theme = 'light';
    } else {
      this.theme = 'dark';
    }

    this.applyTheme(this.theme, false);

    document.querySelectorAll('[data-theme-set]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetTheme = btn.getAttribute('data-theme-set');
        if (targetTheme && targetTheme !== this.theme) {
          this.applyTheme(targetTheme, true);
        }
      });
    });

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
          this.applyTheme(e.matches ? 'dark' : 'light', true);
        }
      });
    }
  },

  applyTheme(theme, animate = false) {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#090B10' : '#F8FAFC');
    }

    document.querySelectorAll('[data-theme-set]').forEach(btn => {
      const isSelected = btn.getAttribute('data-theme-set') === theme;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (animate) {
      document.documentElement.classList.add('theme-transitioning');
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 320);
    }
  }
};
