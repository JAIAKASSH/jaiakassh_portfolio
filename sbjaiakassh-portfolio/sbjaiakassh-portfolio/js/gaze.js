/*
  A.R.I.A. gaze controller
  ------------------------
  The face in the clip is never rotated or warped. Instead, JavaScript chooses
  which *recorded* frame to show by setting video.currentTime, based on the
  direction from the face to the visitor's cursor (or touch point).

  Timeline (measured by inspecting the uploaded clip frame by frame, 24 fps):
    0.00 s  straight ahead      (clip starts here)
    ~0.75 s looking right
    ~1.60 s looking up
    ~2.65 s looking left
    ~3.80 s looking down
    ~4.60-5.00 s back to straight, so the clip loops cleanly into its start

  Because the clip starts and ends on the straight-ahead pose, the timeline is
  treated as a ring. Moving between poses always takes the shorter route around
  the ring, and wrapping past the end to the start is seamless.
*/
(function () {
  'use strict';

  const video = document.getElementById('bg');
  const stage = document.getElementById('gaze');
  const hud   = document.getElementById('hud');
  if (!video || !stage) return;

  /* ---------- Calibration ---------- */

  // Length of the clip the timestamps above were measured on. Times are scaled
  // to the real video.duration at runtime, so the mapping follows the actual file.
  const MEASURED_SECONDS = 5.0;

  // Compass angle around the face: 0 = screen right, 90 = up, 180 = left, 270 = down.
  const GAZE = [
    { deg: 0,   sec: 0.75 }, // right
    { deg: 90,  sec: 1.60 }, // up
    { deg: 180, sec: 2.65 }, // left
    { deg: 270, sec: 3.80 }  // down
  ];
  const STRAIGHT_SEC = 0.0;

  // Where the eyes sit inside the frame (fractions of the visible box).
  // The gaze is measured from here, so the face aims at the cursor, not the screen centre.
  const FACE_X = 0.5;
  const FACE_Y = 0.31;

  // Dead zone: cursor closer than this (fraction of stage width) keeps the face straight.
  const DEAD_ZONE = 0.10;

  // Smoothing time constant (seconds). Larger = calmer, smaller = snappier.
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SMOOTH_TAU = reduceMotion ? 0.22 : 0.10;

  // Maximum scrub speed in seconds of video per real second (2.5 = a fast but readable head turn).
  // Keeps large cursor jumps from snapping through the poses.
  const MAX_RATE = reduceMotion ? 1.2 : 2.5;

  // Only seek when the requested time differs from the shown frame by more than this.
  // Half a frame at 24 fps, so no seek is issued for sub-frame changes (less flicker, fewer decodes).
  const MIN_SEEK = 0.5 / 24;

  /* ---------- State ---------- */

  let duration = 0;
  let ring = [];          // gaze keyframes in real seconds, with a closing wrap point
  let straight = 0;
  let ready = false;

  let cur = 0;            // smoothed timeline position (seconds, 0 <= cur < duration)
  let lastFrame = performance.now();
  let lastDeg = null;
  let lastTarget = 0;

  let pointer = null;     // {x, y} in viewport pixels, or null when nothing is over the page

  /* ---------- Timeline helpers ---------- */

  function wrap(t) {
    return ((t % duration) + duration) % duration;
  }

  // Signed shortest distance on the ring from `from` to `to`.
  function arcDiff(from, to) {
    let x = (to - from + duration / 2) % duration;
    if (x < 0) x += duration;
    return x - duration / 2;
  }

  function angleToSeconds(deg) {
    const a = ((deg % 360) + 360) % 360;
    for (let i = 0; i < ring.length - 1; i++) {
      const p = ring[i];
      const q = ring[i + 1];
      if (a >= p.deg && a < q.deg) {
        const u = (a - p.deg) / (q.deg - p.deg);
        return wrap(p.sec + u * (q.sec - p.sec));
      }
    }
    return wrap(ring[0].sec);
  }

  function buildRing() {
    const scale = duration / MEASURED_SECONDS;
    ring = GAZE.map(k => ({ deg: k.deg, sec: k.sec * scale }));
    // Closing point: back to "right" one full loop later, so interpolation wraps smoothly.
    ring.push({ deg: 360, sec: ring[0].sec + duration });
    straight = STRAIGHT_SEC * scale;
  }

  /* ---------- Target from pointer position ---------- */

  function targetFromPointer() {
    lastDeg = null;
    if (!pointer) return straight;

    const r = stage.getBoundingClientRect();
    const ax = r.left + r.width * FACE_X;
    const ay = r.top + r.height * FACE_Y;
    const dx = pointer.x - ax;
    const dy = pointer.y - ay;

    if (Math.hypot(dx, dy) < DEAD_ZONE * r.width) return straight;

    // Screen y grows downward, so flip it to get a conventional compass angle.
    const deg = Math.atan2(-dy, dx) * 180 / Math.PI;
    lastDeg = (deg + 360) % 360;
    return angleToSeconds(deg);
  }

  /* ---------- Main loop ---------- */

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    if (ready) {
      const target = targetFromPointer();
      lastTarget = target;

      // Exponential smoothing along the ring, so it never freezes on fast movement.
      const k = 1 - Math.exp(-dt / SMOOTH_TAU);
      let step = arcDiff(cur, target) * k;
      const limit = MAX_RATE * dt;
      if (step > limit) step = limit; else if (step < -limit) step = -limit;
      cur = wrap(cur + step);

      // Seek only when the visible frame is out of date, and never while a seek is in flight.
      if (!video.seeking && Math.abs(arcDiff(video.currentTime, cur)) > MIN_SEEK) {
        try { video.currentTime = cur; } catch (e) { /* ignore transient decoder errors */ }
      }

      if (hud && hud.classList.contains('on')) {
        hud.textContent =
          'pointer  ' + (pointer ? Math.round(pointer.x) + ', ' + Math.round(pointer.y) : 'none') + '\n' +
          'angle    ' + (lastDeg === null ? '-' : Math.round(lastDeg) + '°') + '\n' +
          'target   ' + lastTarget.toFixed(3) + ' s\n' +
          'shown    ' + video.currentTime.toFixed(3) + ' s\n' +
          'duration ' + duration.toFixed(3) + ' s';
      }
    }

    requestAnimationFrame(tick);
  }

  /* ---------- Setup ---------- */

  function init() {
    duration = video.duration;
    if (!duration || !isFinite(duration)) return;
    buildRing();
    video.pause();
    video.muted = true;
    cur = straight;
    try { video.currentTime = straight; } catch (e) {}
    ready = true;
  }

  if (video.readyState >= 1) init();
  else video.addEventListener('loadedmetadata', init, { once: true });

  /* ---------- Input ---------- */

  // Desktop: the cursor drives the gaze anywhere on the page.
  window.addEventListener('pointermove', e => {
    pointer = { x: e.clientX, y: e.clientY };
  }, { passive: true });

  // Cursor left the browser window: return to straight ahead.
  window.addEventListener('mouseout', e => {
    if (!e.relatedTarget) pointer = null;
  });

  // Touch: the face follows the finger while it touches the screen, and
  // returns to straight ahead when the finger lifts.
  window.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') pointer = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  const releaseTouch = e => {
    if (e.pointerType === 'touch') pointer = null;
  };
  window.addEventListener('pointerup', releaseTouch, { passive: true });
  window.addEventListener('pointercancel', releaseTouch, { passive: true });

  // Debug HUD: press G or open the page with ?debug.
  if (hud) {
    if (location.search.includes('debug')) hud.classList.add('on');
    window.addEventListener('keydown', e => {
      if (e.key === 'g' || e.key === 'G') hud.classList.toggle('on');
    });
  }

  requestAnimationFrame(tick);
})();
