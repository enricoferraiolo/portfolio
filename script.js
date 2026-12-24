(() => {
  'use strict';

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
  const year = document.getElementById('year');

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Theme (light / dark) ---------- */
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const THEME_KEY = 'portfolio-theme';
  const themeColors = { light: '#ffffff', dark: '#0b1020' };

  const getTheme = () => {
    if (root.dataset.theme === 'light' || root.dataset.theme === 'dark') {
      return root.dataset.theme;
    }
    return darkQuery && darkQuery.matches ? 'dark' : 'light';
  };

  const syncThemeUI = (theme) => {
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', themeColors[theme]);
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  };

  const setTheme = (theme, persist) => {
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (error) {
        /* Storage unavailable (e.g. private browsing): keep the in-memory choice. */
      }
    }
    syncThemeUI(theme);
  };

  if (themeToggle) {
    syncThemeUI(getTheme());

    themeToggle.addEventListener('click', () => {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
    });

    if (darkQuery) {
      const onSystemThemeChange = (event) => {
        if (root.dataset.theme === 'light' || root.dataset.theme === 'dark') return;
        syncThemeUI(event.matches ? 'dark' : 'light');
      };

      if (typeof darkQuery.addEventListener === 'function') {
        darkQuery.addEventListener('change', onSystemThemeChange);
      } else if (typeof darkQuery.addListener === 'function') {
        darkQuery.addListener(onSystemThemeChange);
      }
    }

    window.addEventListener('storage', (event) => {
      if (event.key !== THEME_KEY) return;
      if (event.newValue === 'light' || event.newValue === 'dark') {
        root.dataset.theme = event.newValue;
        syncThemeUI(event.newValue);
      } else {
        root.removeAttribute('data-theme');
        syncThemeUI(getTheme());
      }
    });
  } else {
    syncThemeUI(getTheme());
  }

  /* ---------- Mobile navigation ---------- */
  const setMenu = (open) => {
    if (!toggle || !nav) return;

    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

    const label = toggle.querySelector('.nav-toggle-label');
    if (label) {
      label.textContent = open ? 'Close' : 'Menu';
    }

    nav.classList.toggle('is-open', open);
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    Array.from(nav.querySelectorAll('a')).forEach((link) => {
      link.addEventListener('click', () => {
        setMenu(false);

        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            target.focus({ preventScroll: true });
          }
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener('focusin', (event) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setMenu(false);
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 861px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMenu(false);
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', closeOnDesktop);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  /* ---------- Active section ---------- */
  let activeId = '';

  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (id && href === `#${id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const clearActiveNearTop = () => {
    if (window.scrollY < window.innerHeight * 0.35) {
      setActive('');
    }
  };

  clearActiveNearTop();
  window.addEventListener('scroll', clearActiveNearTop, { passive: true });

  if ('IntersectionObserver' in window && navLinks.length > 0) {
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
