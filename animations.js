'use strict';

/* ── 1. NAV SCROLL ───────────────────────────────────────── */
(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();


/* ── 2. MOBILE HAMBURGER ────────────────────────────────── */
(function () {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mob-menu');
  if (!btn || !menu) return;
  let open = false;

  const toggle = () => {
    open = !open;
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      menu.classList.add('open');
    } else {
      menu.style.opacity = '0';
      menu.style.transform = 'translateY(-12px)';
      setTimeout(() => {
        if (!open) menu.classList.remove('open');
        menu.style.opacity = '';
        menu.style.transform = '';
      }, 300);
    }
  };

  btn.addEventListener('click', toggle);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => open && toggle()));
  document.addEventListener('click', e => {
    if (open && !menu.contains(e.target) && !btn.contains(e.target)) toggle();
  });
})();


/* ── 3. SCROLL REVEAL ───────────────────────────────────── */
(function () {
  // Hero fires immediately
  requestAnimationFrame(() => {
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-left, .hero .reveal-right')
      .forEach(el => el.classList.add('visible'));
  });

  const rest = document.querySelectorAll(
    '.before-after .reveal-up, .before-after .reveal-left, .before-after .reveal-right,' +
    '.four-steps .reveal-up,.workflow .reveal-up,' +
    '.trust .reveal-up,.pricing .reveal-up,.cta-sec .reveal-up'
  );

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  rest.forEach(el => io.observe(el));
})();


/* ── 4. COUNTER ANIMATION ───────────────────────────────── */
(function () {
  const nums = document.querySelectorAll('.stat-n[data-target]');
  if (!nums.length) return;

  const ease = t => 1 - Math.pow(1 - t, 4);

  const animate = el => {
    const target = parseInt(el.dataset.target, 10);
    const dur = 1600;
    const t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      const v = Math.round(ease(p) * target);
      el.textContent = v >= 1000 ? v.toLocaleString() : String(v);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.4 });

  nums.forEach(el => io.observe(el));
})();


/* ── 5. PRICING TOGGLE ───────────────────────────────────── */
(function () {
  const monthlyBtn = document.getElementById('toggle-monthly');
  const annualBtn  = document.getElementById('toggle-annual');
  const amounts    = document.querySelectorAll('.pp-amt[data-monthly]');
  if (!monthlyBtn || !annualBtn) return;

  let annual = false;

  const flip = () => {
    amounts.forEach(el => {
      el.style.transition = 'opacity 0.15s, transform 0.15s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      setTimeout(() => {
        const v = annual ? parseInt(el.dataset.annual) : parseInt(el.dataset.monthly);
        el.textContent = v === 0 ? '0' : v.toLocaleString();
        el.style.opacity = '1';
        el.style.transform = '';
      }, 150);
    });
  };

  monthlyBtn.addEventListener('click', () => {
    if (!annual) return;
    annual = false;
    monthlyBtn.classList.add('active');
    monthlyBtn.setAttribute('aria-pressed', 'true');
    annualBtn.classList.remove('active');
    annualBtn.setAttribute('aria-pressed', 'false');
    flip();
  });

  annualBtn.addEventListener('click', () => {
    if (annual) return;
    annual = true;
    annualBtn.classList.add('active');
    annualBtn.setAttribute('aria-pressed', 'true');
    monthlyBtn.classList.remove('active');
    monthlyBtn.setAttribute('aria-pressed', 'false');
    flip();
  });
})();


/* ── 6. SMOOTH SCROLL ────────────────────────────────────── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '68');
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
    });
  });
})();


/* ── 7. HERO DASHBOARD IMAGE CYCLE ──────────────────────── */
(function () {
  const img = document.getElementById('dash-img-main');
  if (!img) return;

  const slides = ['dashboard_main.png', 'dashboard_3d.png', 'dashboard_proposal.png', 'dashboard_quotation.png'];
  let idx = 0;

  setInterval(() => {
    idx = (idx + 1) % slides.length;
    img.style.transition = 'opacity 0.6s ease';
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = slides[idx];
      img.style.opacity = '1';
    }, 600);
  }, 4000);
})();


/* ── 8. PARALLAX SHAPES (desktop) ───────────────────────── */
(function () {
  if (window.innerWidth < 1024) return;
  const shapes = document.querySelectorAll('.shape-1, .shape-2');
  if (!shapes.length) return;
  let tick = false;
  document.addEventListener('mousemove', e => {
    if (tick) return;
    requestAnimationFrame(() => {
      const mx = (e.clientX / window.innerWidth - 0.5) * 2;
      const my = (e.clientY / window.innerHeight - 0.5) * 2;
      shapes[0] && (shapes[0].style.transform = `translate(${mx * 25}px, ${my * 15}px)`);
      shapes[1] && (shapes[1].style.transform = `translate(${mx * -18}px, ${my * -10}px)`);
      tick = false;
    });
    tick = true;
  });
})();


/* ── 9. FOUR STEPS HOVER GLOW ────────────────────────────── */
(function () {
  document.querySelectorAll('.fs-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 12px 40px rgba(184,146,74,0.15)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
    });
  });
})();
