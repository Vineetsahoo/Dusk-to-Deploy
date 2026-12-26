/* ═══════════════════════════════════════════════════════════════
   NEO-BRUTALISM PORTFOLIO — JavaScript
   No external dependencies (no Three.js)
   ═══════════════════════════════════════════════════════════════ */

/**
 * Screen Loader — shows a neo-brutalist loading screen,
 * then fades it out after page load + minimum display time.
 */
function initScreenLoader() {
  const loader = document.getElementById('screen-loader');
  const MIN_DISPLAY_MS = 1600;
  const startTime = performance.now();

  if (!loader) return;

  document.body.classList.add('is-loading');

  const hideLoader = () => {
    if (loader.classList.contains('is-hidden')) return;
    loader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
    setTimeout(() => loader.remove(), 400);
  };

  const finishLoading = () => {
    const elapsed = performance.now() - startTime;
    const waitTime = Math.max(0, MIN_DISPLAY_MS - elapsed);
    setTimeout(hideLoader, waitTime);
  };

  if (document.readyState === 'complete') {
    finishLoading();
  } else {
    window.addEventListener('load', finishLoading, { once: true });
  }

  // Safety timeout
  setTimeout(hideLoader, MIN_DISPLAY_MS + 3000);
}

/**
 * Scroll Reveal — uses IntersectionObserver to snap-reveal
 * elements with the .reveal-on-scroll class.
 */
class ScrollReveal {
  constructor() {
    this.targets = document.querySelectorAll('.reveal-on-scroll');
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.observer = null;

    this.init();

    // Listen for motion preference changes
    this.prefersReducedMotion.addEventListener('change', () => this.init());
  }

  init() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }

    if (this.prefersReducedMotion.matches) {
      // Immediately show all elements
      this.targets.forEach(el => el.classList.add('is-visible'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.12,
      }
    );

    this.targets.forEach(el => {
      el.classList.remove('is-visible');
      this.observer.observe(el);
    });
  }
}

/**
 * Logo Scroll — scrolls to home when clicking the logo.
 */
function initLogoScroll() {
  const logo = document.querySelector('.logo');
  if (!logo) return;

  logo.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Mobile Navigation — toggles the hamburger menu and mobile nav overlay.
 */
class MobileNav {
  constructor() {
    this.btn = document.getElementById('hamburger-btn');
    this.nav = document.getElementById('mobile-nav');
    this.closeLinks = document.querySelectorAll('[data-nav-close]');

    if (!this.btn || !this.nav) return;

    this.btn.addEventListener('click', () => this.toggle());

    this.closeLinks.forEach(link => {
      link.addEventListener('click', () => this.close());
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.nav.classList.contains('is-open')) {
        this.close();
        this.btn.focus();
      }
    });
  }

  toggle() {
    const isOpen = this.nav.classList.toggle('is-open');
    this.btn.classList.toggle('is-open', isOpen);
    this.btn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  close() {
    this.nav.classList.remove('is-open');
    this.btn.classList.remove('is-open');
    this.btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

/**
 * Skills Marquee — clones the skill items track for seamless infinite scroll.
 * The CSS animation handles the actual scrolling.
 */
class SkillsMarquee {
  constructor() {
    const tracks = document.querySelectorAll('.skills-track');
    tracks.forEach(track => this.setupTrack(track));
  }

  setupTrack(track) {
    if (track.dataset.loopReady === 'true') return;

    const items = Array.from(track.children);
    if (items.length === 0) return;

    // Duplicate one full set so translateX(-50%) creates a seamless loop.
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    // Pause each row on hover for accessibility.
    const row = track.closest('.skills-marquee');
    if (row) {
      row.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
      });
      row.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
      });
    }

    track.dataset.loopReady = 'true';
  }
}

/**
 * Init everything on DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', () => {
  initScreenLoader();
  initLogoScroll();
  new ScrollReveal();
  new MobileNav();
  new SkillsMarquee();
});
