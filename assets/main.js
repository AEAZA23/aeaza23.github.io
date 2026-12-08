/* 余白 — interaction layer */
(() => {
  'use strict';

  const root = document.documentElement;
  const storageKey = 'yubai-theme';
  const toggle = document.querySelector('[data-theme-toggle]');
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('[data-progress]');

  /* ---------- Theme ---------- */
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncThemeButton() {
    if (!toggle) return;
    const isDark = currentTheme() === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? '切换到浅色模式' : '切换到深色模式');
    toggle.setAttribute('title', isDark ? '切换到浅色模式' : '切换到深色模式');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#141412' : '#f3f0e8');
  }

  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem(storageKey, theme); } catch (_) {}
    }
    syncThemeButton();
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  systemDark.addEventListener('change', (event) => {
    let stored = null;
    try { stored = localStorage.getItem(storageKey); } catch (_) {}
    if (!stored) setTheme(event.matches ? 'dark' : 'light', false);
  });

  syncThemeButton();

  /* ---------- Header on scroll ---------- */
  let lastScroll = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      const goingDown = y > lastScroll && y > 240;
      const nearTop = y < 80;
      header.classList.toggle('is-hidden', goingDown && !nearTop);
    }

    if (progress) {
      const article = document.querySelector('[data-article]');
      if (article) {
        const total = Math.max(article.offsetHeight - window.innerHeight, 1);
        const passed = Math.min(Math.max(y - article.offsetTop, 0), total);
        progress.style.width = ((passed / total) * 100).toFixed(2) + '%';
      }
    }

    lastScroll = y;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------- Reveal on view ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ---------- Local clock ---------- */
  const clocks = document.querySelectorAll('[data-clock]');
  if (clocks.length) {
    const format = new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    });
    const tick = () => {
      const value = format.format(new Date());
      clocks.forEach((clock) => { clock.textContent = value; });
    };
    tick();
    window.setInterval(tick, 30000);
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Keyboard article navigation ---------- */
  document.addEventListener('keydown', (event) => {
    if (event.target.matches('input, textarea, select') || event.metaKey || event.ctrlKey || event.altKey) return;
    const prev = document.querySelector('[data-nav-prev]');
    const next = document.querySelector('[data-nav-next]');
    if (event.key === '[' && prev) window.location.href = prev.href;
    if (event.key === ']' && next) window.location.href = next.href;
  });
})();
