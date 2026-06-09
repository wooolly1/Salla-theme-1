/**
 * Jawhara — main theme script.
 * Loaded on every page. Boots Salla's Twilight runtime and wires up the
 * theme's lightweight UI behaviours (sticky header, mobile menu, reveal-on-scroll).
 */

class JawharaTheme {
  constructor() {
    this.onReady(() => this.init());
  }

  onReady(cb) {
    if (document.readyState !== 'loading') {
      cb();
    } else {
      document.addEventListener('DOMContentLoaded', cb);
    }
  }

  init() {
    this.bootSalla();
    this.stickyHeader();
    this.revealOnScroll();
  }

  /** Initialise the Salla Twilight SDK when it is available on the page. */
  bootSalla() {
    if (typeof window.salla === 'undefined') return;

    window.salla.onReady(() => {
      window.salla.init?.();
      // Open the slide-in mobile menu when the header button dispatches the event.
      window.salla.event?.on?.('menu::open', () => {
        document.querySelector('.mobile-menu')?.setAttribute('open', '');
      });
    });
  }

  /** Adds a shadow/condensed state to the sticky header once the page scrolls. */
  stickyHeader() {
    const header = document.querySelector('.jawhara-header.is-sticky');
    if (!header) return;

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /** Fade sections in as they enter the viewport. */
  revealOnScroll() {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach((el) => observer.observe(el));
  }
}

new JawharaTheme();
