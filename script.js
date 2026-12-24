(() => {
  'use strict';

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
  const year = document.getElementById('year');

  if (year) {
    year.textContent = String(new Date().getFullYear());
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
