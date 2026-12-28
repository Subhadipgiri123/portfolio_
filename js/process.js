'use strict';

const Process = {
  init() {
    const cards = document.querySelectorAll('.process-card');
    const pills = document.querySelectorAll('[data-phase-btn]');
    if (!cards.length) return;

    const setActive = (index) => {
      pills.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-phase-btn') === String(index)));
      cards.forEach(c => c.classList.toggle('is-highlighted', c.getAttribute('data-step-index') === String(index)));
    };

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        const idx = pill.getAttribute('data-phase-btn');
        setActive(idx);
      });
    });

    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        const idx = card.getAttribute('data-step-index');
        setActive(idx);
      });
    });
  }
};
