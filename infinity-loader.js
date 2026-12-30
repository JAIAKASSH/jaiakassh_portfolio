/* ==========================================================================
   INFINITY LOOP LOADER — Controller
   Smoothly hides once DOM/fonts are ready (with safe fallback timeout).
   Supports ?replay=1 to preview anytime.
   ========================================================================== */
(() => {
  'use strict';

  const loader = document.getElementById('infinity-loader');
  if (!loader) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const forceReplay = new URLSearchParams(window.location.search).has('replay');

  // Normalize SVG dash length to exact path length so seam is 100% invisible
  const dashPath = loader.querySelector('.infinity-dash');
  if (dashPath && typeof dashPath.getTotalLength === 'function') {
    const len = dashPath.getTotalLength();
    const dashLen = len * 0.28;
    const gapLen = len - dashLen;
    dashPath.style.strokeDasharray = `${dashLen.toFixed(1)} ${gapLen.toFixed(1)}`;
    // Override keyframe offset cleanly using Web Animations API for exact seamless loop
    if (!prefersReduced && typeof dashPath.animate === 'function') {
      dashPath.style.animation = 'none';
      dashPath.animate(
        [
          { strokeDashoffset: 0 },
          { strokeDashoffset: -len }
        ],
        {
          duration: 2100,
          iterations: Infinity,
          easing: 'linear'
        }
      );
    }
  }

  // Only skip if already seen in this session (unless ?replay=1)
  if (!forceReplay) {
    try {
      if (sessionStorage.getItem('jai_inf_seen') === '1') {
        loader.remove();
        return;
      }
    } catch {}
  }

  document.documentElement.classList.add('inf-loading');

  const start = performance.now();
  const MIN_MS = prefersReduced ? 350 : 1200;
  const MAX_MS = 3200;
  let dismissed = false;

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    try { sessionStorage.setItem('jai_inf_seen', '1'); } catch {}

    const elapsed = performance.now() - start;
    const wait = Math.max(0, MIN_MS - elapsed);

    setTimeout(() => {
      loader.classList.add('inf-done');
      document.documentElement.classList.remove('inf-loading');
      setTimeout(() => loader.remove(), 700);
    }, wait);
  }

  // Wait for actual load (or fallback ceiling so it never blocks)
  if (document.readyState === 'complete') {
    dismiss();
  } else {
    window.addEventListener('load', dismiss, { once: true });
    setTimeout(dismiss, MAX_MS);
  }
})();
