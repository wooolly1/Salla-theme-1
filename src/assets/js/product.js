/**
 * Single product page behaviour.
 */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof window.salla === 'undefined') return;

  window.salla.onReady(() => {
    // Surface a confirmation toast once an item is added to the cart.
    window.salla.cart?.event?.onItemAdded?.(() => {
      window.salla.notify?.success?.(window.salla.lang?.get?.('pages.cart.added_to_cart') || 'Added to your bag');
    });
  });
});
