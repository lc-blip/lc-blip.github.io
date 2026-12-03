const helix = document.querySelector('.dna');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncMotionPreference() {
  helix.disabled = reducedMotion.matches;
}

syncMotionPreference();
reducedMotion.addEventListener('change', syncMotionPreference);
helix.addEventListener('click', () => {
  const isPaused = helix.getAttribute('aria-pressed') === 'true';
  helix.setAttribute('aria-pressed', String(!isPaused));
});
