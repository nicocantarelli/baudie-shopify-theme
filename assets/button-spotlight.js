// Spotlight hover (.hover-spotlight in assets/critical.css): pass the
// cursor's place on the button to its CSS, so the light follows it. One
// listener for the whole page, so buttons the cart drawer renders later
// get it too. Touch doesn't hover, so it's skipped.
document.addEventListener(
  'pointermove',
  (event) => {
    if (event.pointerType === 'touch') return;
    const button = event.target.closest?.('.hover-spotlight');
    if (!button) return;
    const rect = button.getBoundingClientRect();
    button.style.setProperty('--spot-x', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    button.style.setProperty('--spot-y', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  },
  { passive: true }
);
