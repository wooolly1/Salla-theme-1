/**
 * Home-page specific behaviour.
 * Kept intentionally small — the heavy lifting (product lists, sliders) is
 * handled by Salla's web components. This just adds polish.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Parallax drift on the hero background for a subtle premium feel.
  const hero = document.querySelector('.jawhara-hero');
  if (hero && window.matchMedia('(min-width: 768px)').matches) {
    window.addEventListener('scroll', () => {
      const offset = window.scrollY * 0.15;
      hero.style.backgroundPositionY = `${offset}px`;
    }, { passive: true });
  }
});
