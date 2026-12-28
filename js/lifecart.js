'use strict';

const LifeCartSimulator = {
  currentGoal: 'gaming',
  currentTier: 'balanced',

  presets: {
    gaming: {
      prompt: '"Build a gaming setup under \u20B980,000"',
      budget: '\u20B980,000',
      compat: 'VESA, Ports & Power \u2713',
      tiers: {
        budget: {
          badge: 'BUDGET SETUP',
          score: 86,
          total: '\u20B956,800',
          saved: '\u20B923,200',
          sellers: '2 Sellers + 1 Pro',
          items: [
            { name: '24" 165Hz IPS Gaming Monitor', price: '\u20B913,499', service: false },
            { name: 'Ryzen Mechanical Combo & Headset', price: '\u20B941,801', service: false },
            { name: 'Doorstep Desk Cable & Stand Setup', price: '\u20B91,500', service: true }
          ]
        },
        balanced: {
          badge: 'BALANCED SETUP',
          score: 92,
          total: '\u20B972,400',
          saved: '\u20B97,600',
          sellers: '3 Sellers + 1 Pro',
          items: [
            { name: 'LG UltraGear 27" QHD 180Hz Monitor', price: '\u20B922,499', service: false },
            { name: 'Logitech Mechanical + Pro Peripherals', price: '\u20B947,901', service: false },
            { name: 'Doorstep Desk & Monitor Mount Setup', price: '\u20B92,000', service: true }
          ]
        },
        premium: {
          badge: 'PREMIUM SETUP',
          score: 96,
          total: '\u20B979,450',
          saved: '\u20B9550',
          sellers: '3 Sellers + 1 Pro',
          items: [
            { name: 'Dell UltraSharp 27" 4K USB-C Monitor', price: '\u20B938,990', service: false },
            { name: 'Wireless Pro Keyboard, Mouse & DAC', price: '\u20B937,960', service: false },
            { name: 'White-Glove Calibration & Mounting', price: '\u20B92,500', service: true }
          ]
        }
      }
    },
    creator: {
      prompt: '"Start a YouTube creator studio under \u20B945,000"',
      budget: '\u20B945,000',
      compat: 'XLR, Mount & Lighting \u2713',
      tiers: {
        budget: {
          badge: 'BUDGET CREATOR',
          score: 84,
          total: '\u20B931,500',
          saved: '\u20B913,500',
          sellers: '2 Sellers + 1 Pro',
          items: [
            { name: 'USB Condenser Mic + Boom Arm Kit', price: '\u20B97,999', service: false },
            { name: 'LED Ring Light + Acoustic Foam Pack', price: '\u20B922,001', service: false },
            { name: 'Home Studio Lighting Alignment', price: '\u20B91,500', service: true }
          ]
        },
        balanced: {
          badge: 'BALANCED CREATOR',
          score: 94,
          total: '\u20B940,800',
          saved: '\u20B94,200',
          sellers: '3 Sellers + 1 Pro',
          items: [
            { name: 'SonyZV Creator Mic + Key Light Duo', price: '\u20B918,900', service: false },
            { name: 'Tripod Rig, Capture Card & Backdrop', price: '\u20B919,900', service: false },
            { name: 'Acoustic & Studio Rig Installation', price: '\u20B92,000', service: true }
          ]
        },
        premium: {
          badge: 'PRO CREATOR KIT',
          score: 97,
          total: '\u20B944,600',
          saved: '\u20B9400',
          sellers: '3 Sellers + 1 Pro',
          items: [
            { name: 'Mirrorless Creator Lens + Dual Softbox', price: '\u20B926,400', service: false },
            { name: 'Broadcast Dynamic Mic & Audio Interface', price: '\u20B915,700', service: false },
            { name: 'Full Studio Framing & Sound Check', price: '\u20B92,500', service: true }
          ]
        }
      }
    },
    office: {
      prompt: '"Set up an ergonomic home office under \u20B935,000"',
      budget: '\u20B935,000',
      compat: 'USB-C Hub & Ergonomics \u2713',
      tiers: {
        budget: {
          badge: 'BUDGET WORKSPACE',
          score: 85,
          total: '\u20B924,900',
          saved: '\u20B910,100',
          sellers: '2 Sellers + 1 Pro',
          items: [
            { name: 'Compact Study Desk & Task Chair', price: '\u20B915,400', service: false },
            { name: '22" FHD Eye-Care Display + Lamp', price: '\u20B98,300', service: false },
            { name: 'Doorstep Furniture Assembly', price: '\u20B91,200', service: true }
          ]
        },
        balanced: {
          badge: 'BALANCED WORKSPACE',
          score: 93,
          total: '\u20B931,400',
          saved: '\u20B93,600',
          sellers: '2 Sellers + 1 Pro',
          items: [
            { name: 'Ergonomic Mesh Chair + Wide Desk', price: '\u20B919,900', service: false },
            { name: '24" IPS Monitor & USB-C Dock', price: '\u20B910,000', service: false },
            { name: 'Doorstep Desk & Arm Assembly', price: '\u20B91,500', service: true }
          ]
        },
        premium: {
          badge: 'EXECUTIVE OFFICE',
          score: 96,
          total: '\u20B934,750',
          saved: '\u20B9250',
          sellers: '3 Sellers + 1 Pro',
          items: [
            { name: 'Lumbar Pro Chair & Cable-Managed Desk', price: '\u20B921,500', service: false },
            { name: '27" QHD Display + Wireless Combo', price: '\u20B911,450', service: false },
            { name: 'Complete Ergonomic Calibration', price: '\u20B91,800', service: true }
          ]
        }
      }
    }
  },

  init() {
    const goalBtns = document.querySelectorAll('.sim-goal-btn');
    const tierBtns = document.querySelectorAll('.tier-btn');
    if (!goalBtns.length || !tierBtns.length) return;

    goalBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const goal = btn.getAttribute('data-goal');
        if (!goal || !this.presets[goal]) return;
        this.currentGoal = goal;
        goalBtns.forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        this.render();
      });
    });

    tierBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const tier = btn.getAttribute('data-tier');
        if (!tier) return;
        this.currentTier = tier;
        tierBtns.forEach(b => b.classList.toggle('tier-btn--active', b === btn));
        this.render();
      });
    });

    this.render();
  },

  render() {
    const goalData = this.presets[this.currentGoal];
    const tierData = goalData && goalData.tiers[this.currentTier];
    if (!goalData || !tierData) return;

    const promptEl = document.getElementById('sim-goal-prompt');
    const budgetEl = document.getElementById('sim-budget');
    const compatEl = document.getElementById('sim-compat');
    const badgeEl = document.getElementById('sim-tier-badge');
    const scoreEl = document.getElementById('sim-score');
    const totalEl = document.getElementById('sim-total');
    const savedEl = document.getElementById('sim-saved');
    const sellersEl = document.getElementById('sim-sellers');
    const itemsEl = document.getElementById('sim-items');

    if (promptEl) promptEl.textContent = goalData.prompt;
    if (budgetEl) budgetEl.textContent = goalData.budget;
    if (compatEl) compatEl.textContent = goalData.compat;
    if (badgeEl) badgeEl.textContent = tierData.badge;
    if (scoreEl) scoreEl.textContent = String(tierData.score);
    if (totalEl) totalEl.textContent = tierData.total;
    if (savedEl) savedEl.textContent = tierData.saved;
    if (sellersEl) sellersEl.textContent = tierData.sellers;

    if (itemsEl) {
      itemsEl.innerHTML = '';
      tierData.items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'solution-item';

        const dot = document.createElement('span');
        dot.className = item.service ? 'solution-item__dot solution-item__dot--cyan' : 'solution-item__dot';

        const name = document.createElement('span');
        name.textContent = item.name;

        const price = document.createElement('span');
        price.className = 'solution-item__price';
        price.textContent = item.price;

        row.appendChild(dot);
        row.appendChild(name);
        row.appendChild(price);
        itemsEl.appendChild(row);
      });
    }
  }
};
