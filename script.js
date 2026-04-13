/* =============================================
   STARFIELD — drifting neon particles, site-wide
   ============================================= */
(function starfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  let stars = [];
  const NEON_PINK = [255, 45, 149];
  const NEON_CYAN = [0, 229, 255];
  const VIOLET    = [139, 92, 246];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width  = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    spawn();
  }

  function spawn() {
    const density = Math.min(140, Math.floor((w * h) / 14000));
    stars = [];
    for (let i = 0; i < density; i++) {
      const palette = [NEON_PINK, NEON_CYAN, VIOLET][Math.floor(Math.random() * 3)];
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08 - 0.03,
        twinkle: Math.random() * Math.PI * 2,
        color: palette,
        baseA: Math.random() * 0.55 + 0.15,
      });
    }
  }

  let scrollOffset = 0;
  window.addEventListener('scroll', () => {
    scrollOffset = window.scrollY;
  }, { passive: true });

  function tick(t) {
    ctx.clearRect(0, 0, w, h);

    // Scroll-driven parallax — stars drift up as page scrolls
    const parallax = scrollOffset * 0.05;

    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      s.twinkle += 0.025;

      // wrap around
      if (s.x < -4) s.x = w + 4;
      if (s.x > w + 4) s.x = -4;
      if (s.y < -4) s.y = h + 4;
      if (s.y > h + 4) s.y = -4;

      const drawY = ((s.y - parallax) % (h + 8) + (h + 8)) % (h + 8) - 4;
      const alpha = s.baseA * (0.55 + 0.45 * Math.sin(s.twinkle));
      const [r, g, b] = s.color;

      // soft halo
      const grad = ctx.createRadialGradient(s.x, drawY, 0, s.x, drawY, s.r * 6);
      grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, drawY, s.r * 6, 0, Math.PI * 2);
      ctx.fill();

      // bright core
      ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, alpha + 0.3)})`;
      ctx.beginPath();
      ctx.arc(s.x, drawY, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  resize();
  window.addEventListener('resize', resize);
  if (!reducedMotion) requestAnimationFrame(tick);
  else {
    // static render for reduced-motion users
    for (const s of stars) {
      const [r, g, b] = s.color;
      ctx.fillStyle = `rgba(${r},${g},${b},${s.baseA})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
})();

/* =============================================
   NAVBAR + SCROLL PROGRESS + PARALLAX
   ============================================= */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
const progressBar = document.getElementById('scrollProgress');
const heroBg = document.querySelector('.hero-bg');
const heroContent = document.querySelector('.hero-content');
const orbs = document.querySelectorAll('.orb');

let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const progress = Math.min(100, (y / Math.max(1, docH)) * 100);

  // Sticky navbar state
  navbar.classList.toggle('scrolled', y > 20);

  // Scroll progress bar
  if (progressBar) progressBar.style.width = progress + '%';

  // Active nav link
  let currentId = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (y >= top) currentId = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });

  // Parallax on hero
  if (y < window.innerHeight * 1.2) {
    if (heroBg)      heroBg.style.transform      = `translate3d(0, ${y * 0.35}px, 0)`;
    if (heroContent) heroContent.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
    orbs.forEach((orb, i) => {
      const depth = 0.15 + (i % 3) * 0.1;
      orb.style.transform = `translate3d(${y * depth * (i % 2 ? 1 : -1)}px, ${y * depth}px, 0) scale(${1 + y * 0.0004})`;
    });
  }

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });

/* =============================================
   HAMBURGER MENU
   ============================================= */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* =============================================
   ROLE CYCLE (hero subtitle)
   ============================================= */
const roles = [
  'AI & Full Stack Developer',
  'LLM Pipeline Engineer',
  'RAG Systems Builder',
  'Backend Architect',
  'Production ML Developer',
];
let roleIndex = 0;
const roleEl = document.getElementById('roleCycle');

function cycleRole() {
  roleEl.style.opacity = '0';
  roleEl.style.transform = 'translateY(8px)';
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleEl.textContent = roles[roleIndex];
    roleEl.style.opacity = '1';
    roleEl.style.transform = 'translateY(0)';
  }, 350);
}

roleEl.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
setInterval(cycleRole, 2800);

/* =============================================
   SCROLL REVEAL (Intersection Observer)
   ============================================= */
const animTargets = document.querySelectorAll(
  '.exp-card, .thesis-card, .skill-category, .project-card, .about-card, .about-text, .contact-method, .contact-form, .about-stats .stat'
);

animTargets.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = [...entry.target.parentElement.querySelectorAll('.fade-up')];
        const delay = Math.min(siblings.indexOf(entry.target), 10) * 70;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

animTargets.forEach(el => observer.observe(el));

/* =============================================
   CONTACT FORM — real backend (Formspree)
   Falls back to mailto: if endpoint isn't configured.
   ============================================= */
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', async e => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  const action = form.getAttribute('action') || '';
  const configured = action && !action.includes('YOUR_FORM_ID');

  // Fallback: open mail client if Formspree isn't wired yet.
  if (!configured) {
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form._subject?.value?.trim() || 'Portfolio Inquiry';
    const message = form.message.value.trim();
    const body = encodeURIComponent(
      `From: ${name} <${email}>\n\n${message}`
    );
    window.location.href =
      `mailto:marcoayman1999@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    formStatus.textContent = 'Opening your mail client… (set up Formspree for direct sends — see comment in index.html)';
    formStatus.className = 'form-status';
    return;
  }

  btn.textContent = 'Sending…';
  btn.disabled = true;
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  try {
    const res = await fetch(action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (res.ok) {
      btn.textContent = 'Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      formStatus.textContent = 'Thanks — I\'ll get back to you soon.';
      formStatus.className = 'form-status success';
      form.reset();
    } else {
      const data = await res.json().catch(() => ({}));
      throw new Error(data?.errors?.[0]?.message || 'Something went wrong.');
    }
  } catch (err) {
    btn.textContent = 'Try Again';
    formStatus.textContent = err.message || 'Network error. Please try again.';
    formStatus.className = 'form-status error';
  } finally {
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
    }, 3500);
  }
});

/* =============================================
   CURSOR GLOW (desktop only)
   ============================================= */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 340px; height: 340px; border-radius: 50%;
    background: radial-gradient(circle, rgba(255,45,149,0.07) 0%, rgba(0,229,255,0.04) 40%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.12s ease, top 0.12s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* =============================================
   SMOOTH ANCHOR CLICKS
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
