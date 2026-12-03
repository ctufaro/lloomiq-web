(() => {
  const phrases = Array.from(document.querySelectorAll('.hero-outcome'));
  const toggle = document.getElementById('hero-rotation-toggle');
  if (phrases.length < 2 || !toggle) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let paused = false;
  let timer;

  function show(next) {
    phrases[index].classList.remove('is-active');
    index = next;
    phrases[index].classList.add('is-active');
  }

  function sync() {
    window.clearInterval(timer);
    toggle.hidden = reducedMotion.matches;
    if (reducedMotion.matches) {
      show(phrases.length - 2); // A general business outcome without motion.
      return;
    }
    toggle.textContent = paused ? 'Resume headlines' : 'Pause headlines';
    if (!paused && !document.hidden) {
      timer = window.setInterval(() => show((index + 1) % phrases.length), 3500);
    }
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', sync);
  else if (reducedMotion.addListener) reducedMotion.addListener(sync);
  sync();
})();
