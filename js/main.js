'use strict';

// ===== CURSOR =====
const Cursor = {
  dot: null, ring: null, mouseX: 0, mouseY: 0, ringX: 0, ringY: 0,
  init() {
    if (!Utils.hasHover() || Utils.isMobile()) return;
    this.dot = document.getElementById('cursor-dot');
    this.ring = document.getElementById('cursor-ring');
    if (!this.dot || !this.ring) return;
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.dot.style.left = e.clientX + 'px';
      this.dot.style.top = e.clientY + 'px';
    });
    const hoverEls = document.querySelectorAll('a, button, [data-magnetic], [data-tilt], .skill-chip, .tier-btn, .sim-goal-btn, .filter-pill, .phase-pill, .inquiry-topic');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor--hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor--hover'));
    });
    document.addEventListener('mousedown', () => document.body.classList.add('cursor--click'));
    document.addEventListener('mouseup', () => document.body.classList.remove('cursor--click'));
    this.animate();
  },
  animate() {
    this.ringX = Utils.lerp(this.ringX, this.mouseX, 0.12);
    this.ringY = Utils.lerp(this.ringY, this.mouseY, 0.12);
    this.ring.style.left = this.ringX + 'px';
    this.ring.style.top = this.ringY + 'px';
    requestAnimationFrame(() => this.animate());
  }
};

// ===== LOADER =====
const Loader = {
  init() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    setTimeout(() => {
      loader.classList.add('is-hidden');
    }, 450);
  }
};

// ===== PROJECT FILTERS =====
const ProjectFilters = {
  init() {
    const buttons = document.querySelectorAll('.filter-pill');
    const cards = document.querySelectorAll('.project-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        buttons.forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        cards.forEach(card => {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-hidden', !show);
          if (show) card.classList.add('is-visible');
        });
      });
    });
  }
};

// ===== PROJECT CASE STUDY MODAL =====
const ProjectModal = {
  modal: null,
  lastFocused: null,

  data: {
    lifecart: {
      eyebrow: 'FLAGSHIP LIVE PLATFORM • 2026',
      title: 'LifeCart — AI-Powered Goal-Based Smart Commerce',
      img: 'images/project_lifecart.jpg',
      alt: 'LifeCart AI-Powered Goal Commerce Platform Preview',
      problem: 'Online shoppers waste hours comparing products across disconnected tabs, guessing compatibility, and separately booking technicians for setup.',
      solution: 'Engineered a multi-role Laravel + MySQL goal-commerce engine with natural-language goal intake, Budget/Balanced/Premium solution tiers, automated split-seller fulfillment, and doorstep installation booking.',
      highlights: [
        'Gemini AI Concierge & Semantic Search',
        '4 Role Portals (Customer, Seller, Provider, Admin)',
        'Compatibility Verification & Solution Score',
        'Razorpay, UPI & COD Checkout + 7-Day Warranty'
      ],
      tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Gemini AI', 'Razorpay'],
      url: 'https://lifecart.infinityfreeapp.com/?i=1'
    },
    hospital: {
      eyebrow: 'HEALTHCARE PORTAL • NOV 2025 – APR 2026',
      title: 'Sunrise Health Center — Hospital Management System',
      img: 'images/project_hospital.jpg',
      alt: 'Sunrise Health Center Hospital Management System UI',
      problem: 'Patients and clinic staff struggled with manual appointment queues, scattered diagnostic schedules, and paper-based medical record tracking.',
      solution: 'Built a full-stack PHP & MySQL management system uniting online appointment booking, doctor directories, patient records, diagnostics, and an administrative dashboard.',
      highlights: [
        'Real-Time Doctor Appointment Scheduling',
        'Patient Medical History & Records Vault',
        'Diagnostic Services & Department Directory',
        'Admin Control Panel with Role Security'
      ],
      tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      url: 'https://sunrishhealthcenter.ifree.page/'
    },
    campus: {
      eyebrow: 'COLLEGE HACKATHON 2026 • 10-HOUR SPRINT',
      title: 'Campus Exchange — Student Marketplace',
      img: 'images/project_campus.jpg',
      alt: 'Campus Exchange Student Marketplace Preview',
      problem: 'College students needed a fast, trustworthy campus-only marketplace to buy, sell, and exchange textbooks, notes, and lab gear without middleman friction.',
      solution: 'Collaborated with Team Future Minds in a 10-hour hackathon sprint to ship a full-stack PHP & MySQL platform with categorized listings and student exchange workflows.',
      highlights: [
        'Shipped Production Build in 10-Hour Sprint',
        'Peer-to-Peer Study Material & Textbook Exchange',
        'Relational MySQL Listing & User Schema',
        'Responsive Campus-Friendly Interface'
      ],
      tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      url: 'https://campusexchange.xo.je/Hackathon/?i=1'
    },
    blinkit: {
      eyebrow: 'FRONTEND ENGINEERING • LIVE ON GITHUB PAGES',
      title: 'Blinkit UI Clone — Quick-Commerce Web App',
      img: 'images/project_blinkit.jpg',
      alt: 'Blinkit Quick-Commerce UI Clone Preview',
      problem: 'Quick-commerce platforms require dense product grids, category rails, and instant cart feedback to stay fast and scannable on mobile screens.',
      solution: 'Crafted a pixel-accurate responsive frontend clone using semantic HTML5, CSS3, Bootstrap, and interactive JavaScript for category browsing and cart UX.',
      highlights: [
        'Mobile-First Quick-Commerce Grid Layout',
        'Dynamic Category & Product Card Components',
        'Sticky Navigation & Cart Interaction UX',
        'Deployed Live via GitHub Pages'
      ],
      tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Responsive UI'],
      url: 'https://subhadipgiri123.github.io/blinkit_project_/'
    }
  },

  init() {
    this.modal = document.getElementById('project-modal');
    if (!this.modal) return;

    const backdrop = document.getElementById('project-modal-backdrop');
    const closeBtn = document.getElementById('project-modal-close');

    document.querySelectorAll('[data-open-project]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const key = btn.getAttribute('data-open-project');
        if (key) this.open(key, btn);
      });
    });

    if (backdrop) backdrop.addEventListener('click', () => this.close());
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.modal.hasAttribute('hidden')) this.close();
    });
  },

  open(key, trigger) {
    const item = this.data[key];
    if (!item || !this.modal) return;
    this.lastFocused = trigger || document.activeElement;

    document.getElementById('pm-eyebrow').textContent = item.eyebrow;
    document.getElementById('pm-title').textContent = item.title;
    const img = document.getElementById('pm-img');
    img.src = item.img;
    img.alt = item.alt;
    document.getElementById('pm-problem').textContent = item.problem;
    document.getElementById('pm-solution').textContent = item.solution;

    const hl = document.getElementById('pm-highlights');
    hl.innerHTML = '';
    item.highlights.forEach(text => {
      const li = document.createElement('li');
      li.textContent = text;
      hl.appendChild(li);
    });

    const tech = document.getElementById('pm-tech');
    tech.innerHTML = '';
    item.tech.forEach(t => {
      const span = document.createElement('span');
      span.textContent = t;
      tech.appendChild(span);
    });

    document.getElementById('pm-live-link').href = item.url;

    this.modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('project-modal-close');
    if (closeBtn) closeBtn.focus();
  },

  close() {
    if (!this.modal) return;
    this.modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (this.lastFocused && typeof this.lastFocused.focus === 'function') {
      this.lastFocused.focus();
    }
  }
};

// ===== COMMAND PALETTE (CTRL+K) =====
const CommandPalette = {
  modal: null,
  input: null,
  list: null,
  selectedIndex: 0,
  lastFocused: null,

  commands: [
    { title: 'Launch LifeCart Live App', sub: 'Open lifecart.infinityfreeapp.com in a new tab', kbd: 'LIVE', run: () => window.open('https://lifecart.infinityfreeapp.com/?i=1', '_blank', 'noopener') },
    { title: 'Launch Blinkit UI Clone', sub: 'Open subhadipgiri123.github.io/blinkit_project_', kbd: 'LIVE', run: () => window.open('https://subhadipgiri123.github.io/blinkit_project_/', '_blank', 'noopener') },
    { title: 'Launch Sunrise Health Center', sub: 'Open sunrishhealthcenter.ifree.page', kbd: 'LIVE', run: () => window.open('https://sunrishhealthcenter.ifree.page/', '_blank', 'noopener') },
    { title: 'Launch Campus Exchange', sub: 'Open campusexchange.xo.je/Hackathon', kbd: 'LIVE', run: () => window.open('https://campusexchange.xo.je/Hackathon/?i=1', '_blank', 'noopener') },
    { title: 'Jump to LifeCart Spotlight', sub: 'Interactive Goal-to-Solution Simulator', kbd: 'SECTION', run: () => { location.hash = '#lifecart'; } },
    { title: 'Jump to Featured Projects', sub: 'View all 4 live builds', kbd: 'SECTION', run: () => { location.hash = '#projects'; } },
    { title: 'Jump to Technical Skills', sub: 'Laravel, PHP, MySQL, Tailwind & CS Core', kbd: 'SECTION', run: () => { location.hash = '#skills'; } },
    { title: 'Jump to Education & Experience', sub: 'BCA 8.01 SGPA & Hackathon Track Record', kbd: 'SECTION', run: () => { location.hash = '#experience'; } },
    { title: 'Open Interactive CV Modal', sub: 'Preview or download Subhadip_Giri_CV.pdf', kbd: 'CV', run: () => CVModal.open() },
    { title: 'Toggle Dark / Light Theme', sub: 'Switch portfolio color mode', kbd: 'THEME', run: () => ThemeManager.applyTheme(ThemeManager.theme === 'dark' ? 'light' : 'dark', true) },
    { title: 'Copy Email Address', sub: 'subhadipgiri12345@gmail.com', kbd: 'COPY', run: () => { navigator.clipboard && navigator.clipboard.writeText('subhadipgiri12345@gmail.com'); Toast.show('Copied subhadipgiri12345@gmail.com'); } }
  ],

  init() {
    this.modal = document.getElementById('cmd-modal');
    this.input = document.getElementById('cmd-input');
    this.list = document.getElementById('cmd-list');
    if (!this.modal || !this.input || !this.list) return;

    const trigger = document.getElementById('cmd-trigger');
    const backdrop = document.getElementById('cmd-modal-backdrop');
    const closeBtn = document.getElementById('cmd-modal-close');

    if (trigger) trigger.addEventListener('click', () => this.open(trigger));
    if (backdrop) backdrop.addEventListener('click', () => this.close());
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());

    this.input.addEventListener('input', () => {
      this.selectedIndex = 0;
      this.render();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.modal.hasAttribute('hidden') ? this.open() : this.close();
        return;
      }
      if (this.modal.hasAttribute('hidden')) return;
      if (e.key === 'Escape') {
        this.close();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const items = this.getFiltered();
        if (items.length) {
          this.selectedIndex = (this.selectedIndex + 1) % items.length;
          this.render();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const items = this.getFiltered();
        if (items.length) {
          this.selectedIndex = (this.selectedIndex - 1 + items.length) % items.length;
          this.render();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const items = this.getFiltered();
        if (items[this.selectedIndex]) {
          items[this.selectedIndex].run();
          this.close();
        }
      }
    });
  },

  getFiltered() {
    const q = (this.input.value || '').trim().toLowerCase();
    if (!q) return this.commands;
    return this.commands.filter(c => c.title.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q) || c.kbd.toLowerCase().includes(q));
  },

  render() {
    const items = this.getFiltered();
    this.list.innerHTML = '';
    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'cmd-item';
      empty.innerHTML = '<div class="cmd-item__left"><span class="cmd-item__title">No matching commands</span><span class="cmd-item__sub">Try searching LifeCart, Blinkit, CV, or Theme</span></div>';
      this.list.appendChild(empty);
      return;
    }
    items.forEach((cmd, idx) => {
      const btn = document.createElement('button');
      btn.className = 'cmd-item' + (idx === this.selectedIndex ? ' is-selected' : '');
      btn.type = 'button';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', idx === this.selectedIndex ? 'true' : 'false');

      const left = document.createElement('div');
      left.className = 'cmd-item__left';
      const title = document.createElement('span');
      title.className = 'cmd-item__title';
      title.textContent = cmd.title;
      const sub = document.createElement('span');
      sub.className = 'cmd-item__sub';
      sub.textContent = cmd.sub;
      left.appendChild(title);
      left.appendChild(sub);

      const kbd = document.createElement('span');
      kbd.className = 'cmd-item__kbd';
      kbd.textContent = cmd.kbd;

      btn.appendChild(left);
      btn.appendChild(kbd);
      btn.addEventListener('click', () => {
        cmd.run();
        this.close();
      });
      this.list.appendChild(btn);
    });
  },

  open(trigger) {
    this.lastFocused = trigger || document.activeElement;
    this.input.value = '';
    this.selectedIndex = 0;
    this.render();
    this.modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.input.focus(), 20);
  },

  close() {
    this.modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (this.lastFocused && typeof this.lastFocused.focus === 'function') {
      this.lastFocused.focus();
    }
  }
};

// ===== QUICK INQUIRY COMPOSER =====
const QuickInquiry = {
  topic: 'Full-Time Software Developer Role',
  init() {
    const topics = document.querySelectorAll('.inquiry-topic');
    const nameInput = document.getElementById('inquiry-name');
    const sendBtn = document.getElementById('inquiry-send');
    if (!topics.length || !sendBtn) return;

    const updateHref = () => {
      const sender = nameInput ? nameInput.value.trim() : '';
      const subject = `${this.topic}${sender ? ' from ' + sender : ''} — Portfolio Inquiry`;
      const body = `Hi Subhadip,\n\nI saw your portfolio (including LifeCart) and would like to connect regarding: ${this.topic}.${sender ? '\n\nBest,\n' + sender : ''}`;
      sendBtn.href = `mailto:subhadipgiri12345@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    topics.forEach(btn => {
      btn.addEventListener('click', () => {
        this.topic = btn.getAttribute('data-topic') || this.topic;
        topics.forEach(b => b.classList.toggle('is-active', b === btn));
        updateHref();
      });
    });

    if (nameInput) nameInput.addEventListener('input', updateHref);
    updateHref();
  }
};

// ===== COPY TO CLIPBOARD & TOAST =====
const Toast = {
  el: null,
  timer: null,
  show(msg) {
    if (!this.el) this.el = document.getElementById('toast');
    if (!this.el) return;
    this.el.textContent = msg;
    this.el.removeAttribute('hidden');
    requestAnimationFrame(() => this.el.classList.add('is-visible'));
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.el.classList.remove('is-visible');
      setTimeout(() => this.el.setAttribute('hidden', ''), 250);
    }, 2200);
  }
};

const CopyActions = {
  init() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          const prev = btn.textContent;
          btn.textContent = 'Copied!';
          Toast.show(`Copied ${value} to clipboard`);
          setTimeout(() => { btn.textContent = prev; }, 1600);
        } catch (err) {
          Toast.show(value);
        }
      });
    });
  }
};

// ===== CV MODAL =====
const CVModal = {
  modal: null,
  backdrop: null,
  closeBtn: null,
  lastFocused: null,
  init() {
    this.modal = document.getElementById('cv-modal');
    this.backdrop = document.getElementById('cv-modal-backdrop');
    this.closeBtn = document.getElementById('cv-modal-close');
    if (!this.modal) return;

    const triggers = document.querySelectorAll('#hero-cv-btn, #floating-cv-btn, [data-open-cv]');
    triggers.forEach(btn => btn.addEventListener('click', (e) => {
      e.preventDefault();
      this.open(btn);
    }));

    if (this.backdrop) this.backdrop.addEventListener('click', () => this.close());
    if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.modal.hasAttribute('hidden')) this.close();
    });
  },
  open(trigger) {
    this.lastFocused = trigger || document.activeElement;
    this.modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    if (this.closeBtn) this.closeBtn.focus();
  },
  close() {
    this.modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (this.lastFocused && typeof this.lastFocused.focus === 'function') {
      this.lastFocused.focus();
    }
  }
};

// ===== BOOTSTRAP =====
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  Cursor.init();
  Loader.init();
  Navbar.init();
  Hero.init();
  Animations.init();
  LifeCartSimulator.init();
  ProjectFilters.init();
  ProjectModal.init();
  CommandPalette.init();
  QuickInquiry.init();
  CopyActions.init();
  Process.init();
  CVModal.init();
});
