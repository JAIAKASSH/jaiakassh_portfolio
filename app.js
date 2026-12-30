/* ==========================================================================
   PORTFOLIO RUNTIME — Preserved 96-frame hero engine + curated showcase
   All editable content lives in window.PORTFOLIO_DATA (data.js).
   ========================================================================== */
(() => {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  // All lightbox-viewable media entries collected in one clean registry
  const LIGHTBOX_ITEMS = [];
  function registerMedia(item) {
    if (!item || !item.id) return item;
    if (!LIGHTBOX_ITEMS.some((x) => x.id === item.id)) LIGHTBOX_ITEMS.push(item);
    return item;
  }

  function imgIcon() {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>`;
  }

  function renderMediaSlot(item, opts = {}) {
    registerMedia(item);
    const ratioClass = item.ratio === '4:5' ? 'ar-4-5'
      : item.ratio === '3:4' ? 'ar-3-4'
      : item.ratio === '4:3' ? 'ar-4-3'
      : 'ar-16-10';
    const badgeClass = opts.warm ? 'mp-badge warm' : 'mp-badge';
    const badgeText = opts.badgeText || item.categoryLabel || 'Photograph';

    if (item.available) {
      return `
        <div class="media-slot ${ratioClass}" data-lightbox-id="${esc(item.id)}" role="button" tabindex="0" aria-label="View ${esc(item.title)} full-screen">
          <img src="${esc(item.src)}" alt="${esc(item.title)}" loading="lazy">
        </div>`;
    }

    return `
      <div class="media-slot ${ratioClass}" data-lightbox-id="${esc(item.id)}" role="button" tabindex="0" aria-label="Photo slot: ${esc(item.title)}">
        <div class="media-placeholder">
          <div class="mp-top">
            <span class="${badgeClass}">${esc(badgeText)}</span>
            <span>${esc(item.ratio || '16:10')}</span>
          </div>
          <div class="mp-center">
            <div class="mp-icon">${imgIcon()}</div>
            <div class="mp-title">${esc(item.title)}</div>
            <div class="mp-sub">${esc(item.meta || 'Replace with actual photograph')}</div>
          </div>
          <div class="mp-path">${esc(item.src)}</div>
        </div>
      </div>`;
  }

  function projectSvgPlate(type) {
    const plates = {
      ml: `<path d="M52 178 C110 170, 130 96, 198 118 S290 156, 366 78" stroke="#38d9c0" stroke-width="2.4"/>
           <circle cx="198" cy="118" r="7" fill="#070d11" stroke="#38d9c0" stroke-width="2"/>
           <circle cx="366" cy="78" r="6" fill="#eab377"/>
           <text x="38" y="198" fill="#b4c0c6" font-family="JetBrains Mono, monospace" font-size="8.5">ML DEPLOYMENT</text>`,
      route: `<path d="M56 176 C120 120, 165 92, 224 104 C282 116, 315 80, 368 98" stroke="#38d9c0" stroke-width="2.4"/>
              <path class="route-dash" d="M56 176 C120 120, 165 92, 224 104 C282 116, 315 80, 368 98" stroke="#f3f1ec" stroke-width="1.4"/>
              <circle cx="56" cy="176" r="8" fill="#070d11" stroke="#38d9c0" stroke-width="2"/>
              <circle cx="224" cy="104" r="9" fill="rgba(56,217,192,0.18)" stroke="#38d9c0" stroke-width="1.8"/>
              <circle cx="368" cy="98" r="8" fill="#070d11" stroke="#eab377" stroke-width="2"/>
              <text x="38" y="198" fill="#b4c0c6" font-family="JetBrains Mono, monospace" font-size="8.5">TRANSPORT WEB APP</text>`,
      game: `<rect x="195" y="53" width="30" height="58" rx="4" fill="rgba(56,217,192,0.14)" stroke="#38d9c0"/>
             <rect x="195" y="158" width="30" height="61" rx="4" fill="rgba(56,217,192,0.14)" stroke="#38d9c0"/>
             <rect x="295" y="53" width="30" height="82" rx="4" fill="rgba(234,179,119,0.12)" stroke="#eab377"/>
             <rect x="122" y="114" width="22" height="16" rx="4" fill="#eab377"/>
             <text x="38" y="198" fill="#b4c0c6" font-family="JetBrains Mono, monospace" font-size="8.5">NEXT.JS + CANVAS API</text>`,
      cloud: `<circle cx="210" cy="126" r="46" stroke="rgba(56,217,192,0.28)" stroke-dasharray="4 4"/>
              <circle cx="210" cy="126" r="22" fill="rgba(56,217,192,0.16)" stroke="#38d9c0" stroke-width="1.8"/>
              <circle cx="148" cy="108" r="6" fill="#eab377"/><circle cx="272" cy="108" r="6" fill="#38d9c0"/>
              <circle cx="172" cy="168" r="5" fill="#38d9c0"/><circle cx="252" cy="168" r="5" fill="#eab377"/>
              <text x="38" y="198" fill="#b4c0c6" font-family="JetBrains Mono, monospace" font-size="8.5">AWS SCD – SKPEC</text>`,
      report: `<rect x="52" y="84" width="316" height="14" rx="4" fill="rgba(243,241,236,0.06)"/>
               <rect x="52" y="84" width="210" height="14" rx="4" fill="rgba(56,217,192,0.45)"/>
               <rect x="52" y="114" width="316" height="14" rx="4" fill="rgba(243,241,236,0.06)"/>
               <rect x="52" y="114" width="174" height="14" rx="4" fill="rgba(234,179,119,0.5)"/>
               <text x="38" y="198" fill="#b4c0c6" font-family="JetBrains Mono, monospace" font-size="8.5">AU R2021 REPORTING</text>`,
      community: `<path d="M210 76 C210 76, 250 120, 250 146 A40 40 0 0 1 170 146 C170 120, 210 76, 210 76 Z" fill="rgba(234,179,119,0.16)" stroke="#eab377" stroke-width="2"/>
                  <path d="M210 132 v24 M198 144 h24" stroke="#f3f1ec" stroke-width="2.2" stroke-linecap="round"/>
                  <text x="38" y="198" fill="#b4c0c6" font-family="JetBrains Mono, monospace" font-size="8.5">COMMUNITY PLATFORM</text>`
    };
    return `<svg class="plate-svg" viewBox="0 0 420 240" fill="none" aria-hidden="true">
      <rect x="20" y="20" width="380" height="200" rx="12" stroke="rgba(243,241,236,0.12)" fill="rgba(5,12,16,0.68)"/>
      <line x1="20" y1="52" x2="400" y2="52" stroke="rgba(243,241,236,0.08)"/>
      <text x="38" y="40" fill="#6c7c85" font-family="JetBrains Mono, monospace" font-size="9">PREVIEW / ${esc(type).toUpperCase()}</text>
      ${plates[type] || plates.report}
    </svg>`;
  }

  function renderProjectCard(p) {
    return `
      <article class="project-card" data-project-id="${esc(p.id)}">
        <div class="project-visual">
          ${p.image.available
            ? `<img src="${esc(p.image.src)}" alt="${esc(p.title)} screenshot" loading="lazy">`
            : `<div class="plate-grid-bg" aria-hidden="true"></div>${projectSvgPlate(p.visualType)}`
          }
          <span class="plate-tag"><i></i>${esc(p.category)}</span>
          ${p.liveUrl ? `<span class="plate-live-badge">LIVE</span>` : ''}
        </div>
        <div class="project-body">
          <div>
            <div class="project-meta-top">
              <span class="project-num">PROJECT ${esc(p.num)}</span>
              <span class="project-cat">${esc(p.subtitle)}</span>
            </div>
            <h3 class="project-title">${esc(p.title)}</h3>
            <p class="project-desc">${esc(p.summary)}</p>
            <div class="chip-row">${p.verifiedTech.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
          </div>
          <div class="project-actions">
            <div class="proj-btn-group">
              ${p.liveUrl ? `<a class="proj-link live" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo &#8599;</a>` : ''}
              <button class="proj-link" type="button" data-open-project="${esc(p.id)}">Details &rarr;</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  /* ------------------------------------------------------------------------
     RENDER CURATED SECTIONS
     ------------------------------------------------------------------------ */
  // 01. Story (uses updated professional-portrait.jpg directly)
  const storyPortrait = {
    id: 'story-portrait',
    title: 'S.B. Jai Akassh',
    meta: 'Computer Science Engineer',
    caption: 'S.B. Jai Akassh — Computer Science Engineer & Community Builder.',
    src: 'assets/personal/professional-portrait.jpg',
    ratio: '4:5',
    categoryLabel: 'Portrait',
    available: true
  };
  document.getElementById('story-portrait-slot').innerHTML = renderMediaSlot(storyPortrait, { badgeText: 'Portrait' });
  document.getElementById('story-timeline').innerHTML = DATA.story.map((s) => `
    <article class="story-step">
      <span class="story-num">${esc(s.step)}</span>
      <div>
        <div class="story-kicker">${esc(s.label)}</div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.body)}</p>
      </div>
    </article>`).join('');

  // 02. Projects (4 featured + 2 expandable)
  const featuredProjects = DATA.projects.filter((p) => p.featured);
  const moreProjects = DATA.projects.filter((p) => !p.featured);
  document.getElementById('featured-projects-grid').innerHTML = featuredProjects.map(renderProjectCard).join('');
  document.getElementById('more-projects-grid').innerHTML = moreProjects.map(renderProjectCard).join('');

  const moreBtn = document.getElementById('toggle-more-projects');
  const moreGrid = document.getElementById('more-projects-grid');
  moreBtn.addEventListener('click', () => {
    const expanded = moreBtn.getAttribute('aria-expanded') === 'true';
    moreBtn.setAttribute('aria-expanded', String(!expanded));
    moreGrid.hidden = expanded;
    moreBtn.textContent = expanded ? `View more projects (${moreProjects.length}) +` : 'Show fewer projects −';
  });

  // Reusable animated slideshow (used for Achievements & AWS Journey)
  function initSlideshow(containerId, slides, label) {
    const el = document.getElementById(containerId);
    if (!el || !slides || !slides.length) return;
    slides.forEach(registerMedia);
    let idx = 0;
    let timer = null;

    el.innerHTML = `
      <div class="ach-stage">
        ${slides.map((s, i) => `
          <div class="ach-slide ${i === 0 ? 'active' : ''}" data-slide="${i}">
            <img src="${esc(s.src)}" alt="${esc(s.title)}" data-lightbox-id="${esc(s.id)}" loading="lazy">
          </div>`).join('')}
      </div>
      <div class="ach-slide-controls">
        <div class="ach-dots" role="tablist" aria-label="${esc(label)}">
          ${slides.map((s, i) => `<button class="ach-dot ${i === 0 ? 'active' : ''}" type="button" data-go-slide="${i}" aria-label="View ${esc(s.title)}"></button>`).join('')}
        </div>
        <div class="ach-nav">
          <span class="ach-counter">01 / ${String(slides.length).padStart(2, '0')}</span>
          <button class="drawer-nav-btn" data-slide-prev type="button" aria-label="Previous">&larr;</button>
          <button class="drawer-nav-btn" data-slide-next type="button" aria-label="Next">&rarr;</button>
        </div>
      </div>`;

    const slideEls = el.querySelectorAll('.ach-slide');
    const dotEls = el.querySelectorAll('.ach-dot');
    const counterEl = el.querySelector('.ach-counter');

    function go(next) {
      idx = (next + slides.length) % slides.length;
      slideEls.forEach((s, i) => s.classList.toggle('active', i === idx));
      dotEls.forEach((d, i) => d.classList.toggle('active', i === idx));
      counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }

    function start() { if (!prefersReduced && !timer) timer = setInterval(() => go(idx + 1), 3000); }
    function stop() { clearInterval(timer); timer = null; }

    el.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-go-slide]');
      if (dot) { stop(); go(Number(dot.dataset.goSlide)); start(); return; }
      if (e.target.closest('[data-slide-prev]')) { stop(); go(idx - 1); start(); return; }
      if (e.target.closest('[data-slide-next]')) { stop(); go(idx + 1); start(); }
    });
    el.addEventListener('mouseenter', stop);
    el.addEventListener('mouseleave', start);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  // 03. Achievements (STRICT: 1 single photo for ITEF, animated slideshow for Other Achievements)
  document.getElementById('itef-single-photo').innerHTML = renderMediaSlot(DATA.achievements.itefPhoto, {
    warm: true, badgeText: 'ITEF PDCE 2025'
  });
  initSlideshow('ach-slideshow', DATA.achievements.otherPhotos, 'Achievement slides');

  // 04. AWS Leadership timeline + animated slideshow + ACE'26 President highlight
  document.getElementById('aws-timeline').innerHTML = DATA.awsTimeline.map((t) => `
    <div class="aws-t-item">
      <div class="aws-t-period">${esc(t.period)}</div>
      <h4>${esc(t.title)}</h4>
      <p>${esc(t.text)}</p>
    </div>`).join('');
  initSlideshow('aws-slideshow', DATA.awsPhotos, 'AWS leadership slides');
  document.getElementById('ace26-photo').innerHTML = renderMediaSlot(DATA.ace26Photo, { badgeText: "ACE'26" });

  // 05. Cybernaut internship builds
  document.getElementById('intern-builds').innerHTML = DATA.internshipBuilds.map((b, i) => `
    <button class="intern-build-btn" type="button" data-open-project="${esc(b.id)}">
      <span class="k">Project 0${i + 1} &middot; Details &rarr;</span>
      <h4>${esc(b.title)}</h4>
      <p>${esc(b.summary)}</p>
    </button>`).join('');

  // 06. Beyond Technology interactive interests
  const intPills = document.getElementById('interest-pills');
  const intContent = document.getElementById('interest-content');
  function renderInterest(id) {
    const item = DATA.interests.find((x) => x.id === id) || DATA.interests[0];
    intPills.querySelectorAll('.explore-pill').forEach((b) => {
      const active = b.dataset.id === item.id;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    intContent.innerHTML = `
      <div class="explore-kicker">${esc(item.label)}</div>
      <h4>${esc(item.title)}</h4>
      <p style="margin-bottom:0;">${esc(item.desc)}</p>`;
  }
  intPills.innerHTML = DATA.interests.map((x) => `
    <button class="explore-pill" type="button" role="tab" aria-selected="false" data-id="${esc(x.id)}">${esc(x.label)}</button>`).join('');
  intPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.explore-pill');
    if (btn) renderInterest(btn.dataset.id);
  });
  renderInterest(DATA.interests[0].id);

  // 07. Technical Toolkit
  document.getElementById('skills-grid').innerHTML = DATA.skills.map((s) => `
    <article class="skill-card">
      <div>
        <h3>${esc(s.group)}</h3>
        <div class="s-note">${esc(s.note)}</div>
      </div>
      <div class="chip-row">${s.items.map((item) => `<span class="chip">${esc(item)}</span>`).join('')}</div>
    </article>`).join('');

  // 08. Selective 6-photo Gallery as Slideshow ("Moments that define the journey")
  initSlideshow('gallery-slideshow', DATA.gallery, 'Moments that define the journey');

  // Subtle ambient light twinkle particles over navy backdrop
  const twinkleLayer = document.getElementById('twinkle-layer');
  if (twinkleLayer && !prefersReduced) {
    const colors = ['rgba(243,241,236,0.9)', 'rgba(56,217,192,0.85)', 'rgba(234,179,119,0.8)'];
    const stars = Array.from({ length: 34 }, (_, i) => {
      const x = ((i * 37 + 13) % 97) + 1.5;
      const y = ((i * 53 + 7) % 95) + 2;
      const size = (i % 3 === 0) ? 2.5 : 1.7;
      const dur = (3.4 + (i % 5) * 0.9).toFixed(1);
      const delay = ((i % 7) * 0.65).toFixed(2);
      const peak = (0.35 + (i % 4) * 0.14).toFixed(2);
      const col = colors[i % colors.length];
      return `<span class="twinkle-star" style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;background:${col};box-shadow:0 0 ${size * 3}px ${col};--dur:${dur}s;--delay:${delay}s;--peak:${peak};"></span>`;
    }).join('');
    twinkleLayer.innerHTML = stars;
  }

  // Hero name opening stagger animation
  const heroTitleEl = document.querySelector('.hero-title');
  if (heroTitleEl && !prefersReduced) {
    const raw = heroTitleEl.textContent.trim();
    heroTitleEl.innerHTML = raw.split('').map((ch, i) => (
      ch === ' ' ? ' ' : `<span class="char" style="animation-delay:${(0.12 + i * 0.042).toFixed(3)}s">${esc(ch)}</span>`
    )).join('');
  }

  // Footer social links
  const footerLinks = document.getElementById('footer-links');
  const socials = [];
  if (DATA.profile.social.linkedin) socials.push(`<a href="${esc(DATA.profile.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn &#8599;</a>`);
  if (DATA.profile.social.github) socials.push(`<a href="${esc(DATA.profile.social.github)}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>`);
  if (socials.length) footerLinks.insertAdjacentHTML('afterbegin', socials.join(''));

  // Spotlight hover on project cards
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     PROJECT DETAIL DRAWER (covers selected projects + internship builds)
     ------------------------------------------------------------------------ */
  const ALL_DRAWER_ITEMS = [...DATA.projects, ...DATA.internshipBuilds];
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('case-drawer');
  const drawerScroll = document.getElementById('drawer-scroll');
  let activeIdx = 0;
  let lastFocused = null;

  function renderDrawer(idx) {
    activeIdx = (idx + ALL_DRAWER_ITEMS.length) % ALL_DRAWER_ITEMS.length;
    const p = ALL_DRAWER_ITEMS[activeIdx];
    document.getElementById('drawer-crumb').textContent = `${p.num} · ${p.category}`;
    document.getElementById('drawer-title').textContent = p.title;
    document.getElementById('drawer-lead').textContent = p.summary;
    document.getElementById('drawer-desc').textContent = p.description;
    document.getElementById('drawer-role').textContent = p.role;
    document.getElementById('drawer-tech').innerHTML = p.verifiedTech.map((t) => `<span class="chip">${esc(t)}</span>`).join('');

    const links = [];
    if (p.liveUrl) links.push(`<a class="btn btn-primary btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo &#8599;</a>`);
    if (p.repoUrl) links.push(`<a class="btn btn-ghost btn-sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>`);
    document.getElementById('drawer-links').innerHTML = links.join('');

    document.getElementById('drawer-preview').innerHTML = renderMediaSlot({
      id: `prev-${p.id}`, title: `${p.title} — Preview`, meta: p.subtitle,
      src: p.image.src, ratio: '16:10', available: p.image.available, categoryLabel: 'Preview'
    });
    drawerScroll.scrollTop = 0;
  }

  function openDrawer(id) {
    const idx = ALL_DRAWER_ITEMS.findIndex((x) => x.id === id);
    if (idx < 0) return;
    lastFocused = document.activeElement;
    renderDrawer(idx);
    drawerBackdrop.classList.add('open'); drawer.classList.add('open');
    drawerBackdrop.setAttribute('aria-hidden', 'false'); drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => document.getElementById('drawer-close').focus(), 50);
  }

  function closeDrawer() {
    drawerBackdrop.classList.remove('open'); drawer.classList.remove('open');
    drawerBackdrop.setAttribute('aria-hidden', 'true'); drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused) lastFocused.focus();
  }

  document.addEventListener('click', (e) => {
    const trig = e.target.closest('[data-open-project]');
    if (trig) openDrawer(trig.dataset.openProject);
  });
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  document.getElementById('drawer-prev').addEventListener('click', () => renderDrawer(activeIdx - 1));
  document.getElementById('drawer-next').addEventListener('click', () => renderDrawer(activeIdx + 1));

  /* ------------------------------------------------------------------------
     FULL-SCREEN LIGHTBOX
     ------------------------------------------------------------------------ */
  const lbBackdrop = document.getElementById('lightbox-backdrop');
  const lb = document.getElementById('lightbox');
  let activeLbIdx = 0;

  function renderLb(idx) {
    activeLbIdx = (idx + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length;
    const item = LIGHTBOX_ITEMS[activeLbIdx];
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-caption').textContent = item.caption || item.meta || '';
    document.getElementById('lightbox-media').innerHTML = item.available
      ? `<img src="${esc(item.src)}" alt="${esc(item.title)}">`
      : renderMediaSlot(item, { badgeText: item.categoryLabel });
  }

  function openLb(id) {
    const idx = LIGHTBOX_ITEMS.findIndex((x) => x.id === id);
    if (idx < 0) return;
    lastFocused = document.activeElement;
    renderLb(idx);
    lbBackdrop.classList.add('open'); lb.classList.add('open');
    lbBackdrop.setAttribute('aria-hidden', 'false'); lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => document.getElementById('lb-close').focus(), 50);
  }

  function closeLb() {
    lbBackdrop.classList.remove('open'); lb.classList.remove('open');
    lbBackdrop.setAttribute('aria-hidden', 'true'); lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused) lastFocused.focus();
  }

  document.addEventListener('click', (e) => {
    const slot = e.target.closest('[data-lightbox-id]');
    if (slot) openLb(slot.dataset.lightboxId);
  });
  document.addEventListener('keydown', (e) => {
    if (drawer.classList.contains('open')) {
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'ArrowRight') renderDrawer(activeIdx + 1);
      if (e.key === 'ArrowLeft') renderDrawer(activeIdx - 1);
      return;
    }
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') renderLb(activeLbIdx + 1);
      if (e.key === 'ArrowLeft') renderLb(activeLbIdx - 1);
    }
  });
  document.getElementById('lb-close').addEventListener('click', closeLb);
  lbBackdrop.addEventListener('click', closeLb);
  document.getElementById('lb-prev').addEventListener('click', () => renderLb(activeLbIdx - 1));
  document.getElementById('lb-next').addEventListener('click', () => renderLb(activeLbIdx + 1));

  /* ------------------------------------------------------------------------
     PRESERVED 96-FRAME CINEMATIC SCROLL HERO ENGINE
     ------------------------------------------------------------------------ */
  const FRAME_COUNT = 96;
  const FRAME_PATH = (i) => `frames/frame-${String(i + 1).padStart(3, '0')}.jpg`;
  const canvas = document.getElementById('frame-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const stage = document.querySelector('.scroll-stage');
  const beat0 = document.getElementById('beat-0');
  const beat1 = document.getElementById('beat-1');
  const beat2 = document.getElementById('beat-2');
  const railDots = [document.getElementById('rail-0'), document.getElementById('rail-1'), document.getElementById('rail-2')];
  const scrollCue = document.getElementById('scroll-cue');
  const frameCounter = document.getElementById('frame-counter');
  const frameRing = document.getElementById('frame-ring');
  const preloadTrack = document.getElementById('preload-track');
  const preloadFill = document.getElementById('preload-fill');
  const scrollProgressBar = document.getElementById('scroll-progress');
  const siteNav = document.getElementById('site-nav');

  const navLinks = document.querySelectorAll('.nav-link');
  const spySections = ['story', 'projects', 'achievements', 'leadership', 'gallery']
    .map((id) => document.getElementById(id)).filter(Boolean);

  function updateScrollSpy(scrollY) {
    const heroBottom = stage.offsetHeight - window.innerHeight * 0.35;
    if (scrollY < heroBottom) { navLinks.forEach((a) => a.classList.remove('active')); return; }
    const probe = scrollY + window.innerHeight * 0.38;
    let currentId = '';
    for (const sec of spySections) { if (sec.offsetTop <= probe) currentId = sec.id; }
    const contactEl = document.getElementById('contact');
    if (contactEl && contactEl.offsetTop <= probe) currentId = '';
    navLinks.forEach((a) => a.classList.toggle('active', currentId !== '' && a.getAttribute('href') === `#${currentId}`));
  }

  const images = new Array(FRAME_COUNT);
  let loadedCount = 0, currentRendered = -1, targetProgress = 0, smoothProgress = 0, rafId = null;

  function loadFrame(i) {
    const img = new Image();
    img.decoding = 'async';
    img.src = FRAME_PATH(i);
    const done = () => {
      loadedCount++;
      preloadFill.style.width = `${Math.round((loadedCount / FRAME_COUNT) * 100)}%`;
      if (i === 0) { resizeCanvas(); drawFrame(0, true); }
      if (loadedCount >= FRAME_COUNT) setTimeout(() => preloadTrack.classList.add('done'), 250);
    };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    images[i] = img;
  }
  for (let i = 0; i < FRAME_COUNT; i++) loadFrame(i);

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    drawFrame(currentRendered < 0 ? 0 : currentRendered, true);
  }

  function drawFrame(index, force = false) {
    let img = images[index];
    if (!img || !img.complete || !img.naturalWidth) {
      for (let off = 1; off < FRAME_COUNT; off++) {
        if (index - off >= 0 && images[index - off]?.complete && images[index - off].naturalWidth) { img = images[index - off]; break; }
        if (index + off < FRAME_COUNT && images[index + off]?.complete && images[index + off].naturalWidth) { img = images[index + off]; break; }
      }
    }
    if (!img || !img.complete || !img.naturalWidth) return;
    if (!force && index === currentRendered) return;
    currentRendered = index;
    const cw = canvas.width, ch = canvas.height;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale, dh = ih * scale;
    ctx.fillStyle = '#07101f';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.24, dw, dh);
  }

  function beatWindow(p, a, b, c, d) {
    if (p <= a || p >= d) return 0;
    if (p < b) return (p - a) / (b - a);
    if (p > c) return 1 - (p - c) / (d - c);
    return 1;
  }

  function applyBeat(el, alpha) {
    const e = Math.max(0, Math.min(1, alpha));
    el.style.opacity = e.toFixed(3);
    el.style.transform = `translateY(${((1 - e) * 20).toFixed(1)}px)`;
    el.style.pointerEvents = e > 0.35 ? 'auto' : 'none';
  }

  function getStageProgress() {
    const rect = stage.getBoundingClientRect();
    return Math.min(Math.max(-rect.top / Math.max(1, stage.offsetHeight - window.innerHeight), 0), 1);
  }

  function renderHero(p) {
    const idx = Math.round(p * (FRAME_COUNT - 1));
    drawFrame(idx);
    applyBeat(beat0, p < 0.16 ? 1 : Math.max(0, 1 - (p - 0.16) / 0.12));
    applyBeat(beat1, beatWindow(p, 0.30, 0.40, 0.54, 0.62));
    applyBeat(beat2, p < 0.64 ? 0 : Math.min(1, (p - 0.64) / 0.10));
    const activeBeat = p < 0.32 ? 0 : p < 0.64 ? 1 : 2;
    railDots.forEach((d, i) => d.classList.toggle('active', i === activeBeat));
    scrollCue.style.opacity = Math.max(0, 1 - p * 4.2).toFixed(3);
    frameCounter.textContent = `SEQ ${String(idx + 1).padStart(3, '0')} / 096`;
    frameRing.style.strokeDashoffset = (37.7 * (1 - p)).toFixed(2);
  }

  function tick() {
    if (prefersReduced) { smoothProgress = targetProgress; renderHero(smoothProgress); rafId = null; return; }
    const diff = targetProgress - smoothProgress;
    if (Math.abs(diff) > 0.0005) { smoothProgress += diff * 0.14; renderHero(smoothProgress); rafId = requestAnimationFrame(tick); }
    else { smoothProgress = targetProgress; renderHero(smoothProgress); rafId = null; }
  }

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxDoc = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxDoc))})`;
    siteNav.classList.toggle('scrolled', scrollY > 40);
    updateScrollSpy(scrollY);
    targetProgress = getStageProgress();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  resizeCanvas();
  targetProgress = smoothProgress = getStageProgress();
  renderHero(smoothProgress);
  onScroll();

  /* ------------------------------------------------------------------------
     SCROLL REVEALS, MOBILE MENU, IST CLOCK, COPY EMAIL & BACK TO TOP
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  function revealPassed() {
    const vh = window.innerHeight;
    revealEls.forEach((el) => {
      if (!el.classList.contains('in') && el.getBoundingClientRect().top < vh * 1.05) el.classList.add('in');
    });
  }
  if (prefersReduced) revealEls.forEach((el) => el.classList.add('in'));
  else {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in'); o.unobserve(entry.target); } });
    }, { threshold: 0.06, rootMargin: '0px 0px 40px 0px' });
    revealEls.forEach((el) => obs.observe(el));
    window.addEventListener('scroll', revealPassed, { passive: true });
    revealPassed();
  }

  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  // Light / Dark Mode Toggle (persisted)
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  if (savedTheme === 'light') document.documentElement.setAttribute('data-theme', 'light');
  function syncThemeLabel() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (themeToggle) themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  }
  syncThemeLabel();
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (next === 'light') document.documentElement.setAttribute('data-theme', 'light');
      else document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio_theme', next);
      syncThemeLabel();
    });
  }

  // Smooth Magnetic Cursor Animation (desktop fine pointers)
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  if (cursorDot && cursorRing && !prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    let mx = -100, my = -100, rx = -100, ry = -100, cursorActive = false;
    function animCursor() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cursorDot.style.left = `${mx}px`;
      cursorDot.style.top = `${my}px`;
      cursorRing.style.left = `${rx.toFixed(1)}px`;
      cursorRing.style.top = `${ry.toFixed(1)}px`;
      if (cursorActive) requestAnimationFrame(animCursor);
    }
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
      const interactive = e.target.closest('a, button, [role="button"], .media-slot, .project-card');
      cursorRing.classList.toggle('hover', Boolean(interactive));
      if (!cursorActive) { cursorActive = true; requestAnimationFrame(animCursor); }
    }, { passive: true });
    window.addEventListener('pointerdown', () => cursorRing.classList.add('down'));
    window.addEventListener('pointerup', () => cursorRing.classList.remove('down'));
    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
      cursorActive = false;
    });
  }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    mobileNav.classList.toggle('open', !open);
  });
  mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
  }));

  const navTime = document.getElementById('nav-time');
  function updateClock() {
    try {
      navTime.textContent = `IST ${new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(new Date())}`;
    } catch { navTime.textContent = 'IN · LIVE'; }
  }
  updateClock();
  setInterval(updateClock, 30000);

  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  let toastTimer = null;
  function showToast(msg) {
    toastText.textContent = msg; toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  const copyBadge = document.getElementById('copy-badge');
  document.getElementById('copy-email').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(DATA.profile.email); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = DATA.profile.email; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove();
    }
    copyBadge.textContent = 'Copied ✓';
    showToast(`Email copied: ${DATA.profile.email}`);
    setTimeout(() => { copyBadge.textContent = 'Copy'; }, 2400);
  });

  document.getElementById('back-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
})();
