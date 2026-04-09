/* ================================================================
   TEJAS BHOSALE — PORTFOLIO  |  script1.js
================================================================ */

'use strict';

/* ── UTILITY ───────────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ================================================================
   1. THEME TOGGLE
================================================================ */
(function initTheme() {
  const btn  = $('#themeBtn');
  const icon = $('#themeIcon');
  const html = document.documentElement;
  const KEY  = 'tb-theme';

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(KEY, theme);
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }

  // Restore saved theme
  applyTheme(localStorage.getItem(KEY) || 'dark');

  btn.addEventListener('click', () => {
    applyTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
  });
})();

/* ================================================================
   2. MOBILE MENU
================================================================ */
(function initMenu() {
  const btn  = $('#menuBtn');
  const menu = $('#navMenu');

  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
  });

  // Close on nav link click
  $$('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
      btn.classList.remove('open');
      menu.classList.remove('open');
    }
  });
})();

/* ================================================================
   3. STICKY HEADER
================================================================ */
(function initHeader() {
  const header = $('#header');
  if (!header) return;

  const update = () => header.classList.toggle('sticky', window.scrollY > 40);
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

/* ================================================================
   4. SCROLL PROGRESS BAR
================================================================ */
(function initScrollBar() {
  const bar = $('#scrollBar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const total     = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = total ? Math.min(100, (scrolled / total) * 100) : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ================================================================
   5. ACTIVE NAV HIGHLIGHT
================================================================ */
(function initActiveNav() {
  const links    = $$('.nav__link');
  const sections = $$('section[id]');
  if (!links.length || !sections.length) return;

  function update() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY + 140 >= sec.offsetTop) {
        current = sec.id;
      }
    });

    links.forEach(link => {
      const active = link.dataset.section === current;
      link.classList.toggle('active', active);
    });
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
})();

/* ================================================================
   6. CUSTOM CURSOR
================================================================ */
(function initCursor() {
  const dot      = $('#cursor');
  const follower = $('#cursorFollower');
  if (!dot || !follower) return;

  // Hide on touch devices
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let ticking = false;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';

    if (!ticking) {
      requestAnimationFrame(() => {
        followerX += (mouseX - followerX) * 0.14;
        followerY += (mouseY - followerY) * 0.14;
        follower.style.left = followerX + 'px';
        follower.style.top  = followerY + 'px';
        ticking = false;
      });
      ticking = true;
    }
  });

  // Smooth follower loop
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Grow on interactive elements
  const interactables = 'a, button, .pcard, .skill-card, .stat-box, input, textarea';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactables)) {
      dot.style.transform = 'translate(-50%,-50%) scale(2.2)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
      follower.style.borderColor = 'rgba(61,139,255,.6)';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactables)) {
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.borderColor = 'rgba(61,139,255,.4)';
    }
  });
})();

/* ================================================================
   7. TYPING EFFECT (Hero)
================================================================ */
(function initTyping() {
  const el = $('#roleTyped');
  if (!el) return;

  const words = [
    'Full Stack Developer',
    'Creative Technologist',
    'MERN Stack Engineer',
    'Java Full Stack Dev',
    'Aspiring Product Designer'
  ];

  let wIdx    = 0;
  let cIdx    = 0;
  let deleting = false;

  function type() {
    const word  = words[wIdx];
    const delay = deleting
      ? 48
      : cIdx === word.length
        ? 1800
        : 82;

    el.textContent = deleting
      ? word.slice(0, --cIdx)
      : word.slice(0, ++cIdx);

    if (!deleting && cIdx > word.length) {
      deleting = true;
    } else if (deleting && cIdx < 0) {
      deleting = false;
      cIdx     = 0;
      wIdx     = (wIdx + 1) % words.length;
    }

    setTimeout(type, delay);
  }

  // Start after short delay so hero reveals first
  setTimeout(type, 800);
})();

/* ================================================================
   8. SCROLL REVEAL (Intersection Observer)
================================================================ */
(function initReveal() {
  const els = $$('.reveal, .animate-in');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  els.forEach(el => observer.observe(el));

  // Trigger items already in viewport on load
  window.addEventListener('load', () => {
    els.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 40) {
        el.classList.add('visible');
      }
    });
  });
})();

/* ================================================================
   9. ANIMATED STAT COUNTERS
================================================================ */
(function initCounters() {
  const items = $$('.counter[data-target]');
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current  = 0;
      const step   = Math.max(1, Math.ceil(target / 50));
      const tick   = 38;

      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + '+';
        if (current >= target) {
          clearInterval(timer);
          el.textContent = target + '+';
        }
      }, tick);

      observer.unobserve(el);
    });
  }, { threshold: 0.55 });

  items.forEach(el => observer.observe(el));
})();

/* ================================================================
   10. SKILL BAR ANIMATION
================================================================ */
(function initSkillBars() {
  const bars = $$('.sbar__fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const bar = entry.target;
      const pct = bar.dataset.pct || 0;

      // Small delay so the reveal animation plays first
      setTimeout(() => {
        bar.style.width = pct + '%';
      }, 150);

      observer.unobserve(bar);
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
})();

/* ================================================================
   11. PARTICLE CANVAS (Hero Background)
================================================================ */
(function initCanvas() {
  const canvas = $('#heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function Particle() {
    this.x     = rand(0, W);
    this.y     = rand(0, H);
    this.r     = rand(0.5, 1.8);
    this.vx    = rand(-0.35, 0.35);
    this.vy    = rand(-0.35, 0.35);
    this.alpha = rand(0.12, 0.55);
  }

  function initParticles() {
    particles = [];
    const count = Math.floor((W * H) / 11000);
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function getColor() {
    return document.documentElement.dataset.theme === 'light'
      ? '61, 139, 255'
      : '61, 139, 255';
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const c = getColor();

    particles.forEach((p, i) => {
      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c}, ${p.alpha})`;
      ctx.fill();

      // Connect nearby
      for (let j = i + 1; j < particles.length; j++) {
        const q  = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const d  = Math.sqrt(dx * dx + dy * dy);

        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${c}, ${(1 - d / 130) * 0.07})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }

  // Init
  resize();
  initParticles();
  draw();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      initParticles();
    }, 200);
  });
})();

/* ================================================================
   12. CONTACT FORM VALIDATION + SUBMIT
================================================================ */
(function initForm() {
  const form       = $('#contactForm');
  const submitBtn  = $('#submitBtn');
  const btnLabel   = $('#btnLabel');
  const successMsg = $('#formSuccess');

  if (!form) return;

  const fields = [
    {
      id    : 'fname',
      errId : 'fnameErr',
      msg   : 'Please enter your full name (min 2 characters).',
      valid : v => v.trim().length >= 2
    },
    {
      id    : 'femail',
      errId : 'femailErr',
      msg   : 'Please enter a valid email address.',
      valid : v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
    },
    {
      id    : 'fmessage',
      errId : 'fmessageErr',
      msg   : 'Message must be at least 10 characters.',
      valid : v => v.trim().length >= 10
    }
  ];

  // Clear error on input
  fields.forEach(({ id, errId }) => {
    const input = document.getElementById(id);
    const errEl = document.getElementById(errId);
    if (!input) return;

    input.addEventListener('input', () => {
      input.classList.remove('has-error');
      if (errEl) errEl.textContent = '';
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    let isValid = true;

    fields.forEach(({ id, errId, msg, valid }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(errId);
      if (!input) return;

      if (!valid(input.value)) {
        input.classList.add('has-error');
        if (errEl) errEl.textContent = msg;
        isValid = false;
      } else {
        input.classList.remove('has-error');
        if (errEl) errEl.textContent = '';
      }
    });

    if (!isValid) return;

    // Simulate send
    submitBtn.disabled = true;
    const origIcon = '<i class="fas fa-paper-plane"></i>';
    submitBtn.querySelector('i').className = 'fas fa-spinner fa-spin';
    btnLabel.textContent = 'Sending…';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.querySelector('i').className = 'fas fa-paper-plane';
      btnLabel.textContent = 'Send Message';

      if (successMsg) {
        successMsg.classList.add('show');
        setTimeout(() => successMsg.classList.remove('show'), 5000);
      }

      form.reset();
    }, 1800);
  });
})();

/* ================================================================
   13. PROJECT CARD MAGNETIC HOVER (subtle)
================================================================ */
(function initCardHover() {
  const cards = $$('.pcard, .skill-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left - rect.width  / 2;
      const y      = e.clientY - rect.top  - rect.height / 2;
      const rX     = (y / rect.height) * 4;
      const rY     = -(x / rect.width)  * 4;

      card.style.transform = `translateY(-9px) rotateX(${rX}deg) rotateY(${rY}deg)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.4s ease';
    });
  });
})();

/* ================================================================
   14. SMOOTH SCROLL (anchor links — supplements CSS)
================================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // header height
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();

/* ================================================================
   15. HERO ANIMATE-IN ON LOAD
================================================================ */
window.addEventListener('load', () => {
  $$('.animate-in').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('visible');
    }
  });
});
