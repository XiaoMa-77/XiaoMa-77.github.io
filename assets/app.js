import { CATEGORIES, I18N, PILLARS, PROFILE, PROJECTS } from '../data/projects.js';

const STORAGE_THEME = 'xiaoma_site_theme';
const STORAGE_LANG = 'xiaoma_site_lang';
const CACHE_GH_KEY = 'xiaoma_gh_repos_v2';
const CACHE_TTL_MS = 10 * 60 * 1000;

const state = {
  theme: localStorage.getItem(STORAGE_THEME) === 'midnight' ? 'midnight' : 'porcelain',
  lang: localStorage.getItem(STORAGE_LANG) === 'en' ? 'en' : 'zh',
  category: 'all',
  query: '',
  projects: PROJECTS.map(p => ({ ...p })),
  activeModalId: null,
  lastFocused: null,
};

const $ = id => document.getElementById(id);

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  for (const child of children) {
    if (typeof child === 'string') node.appendChild(document.createTextNode(child));
    else if (child) node.appendChild(child);
  }
  return node;
}

function svgIcon(kind) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', kind === 'star' ? '13' : '22');
  svg.setAttribute('height', kind === 'star' ? '13' : '22');
  svg.setAttribute('fill', kind === 'star' ? 'currentColor' : 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const paths = {
    star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
    sparkles: ['M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z', 'M5 19l.9 2.1L8 22l-2.1.9L5 25', 'M19 3l.7 1.6L21.3 5.3l-1.6.7L19 7.6'],
    cube: ['M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z', 'M3.27 6.96 12 12.01l8.73-5.05', 'M12 22.08V12'],
    cpu: ['M4 4h16v16H4z', 'M9 9h6v6H9z', 'M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3'],
  }[kind] || [];

  for (const d of paths) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
}

function applyTheme(theme) {
  state.theme = theme === 'midnight' ? 'midnight' : 'porcelain';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem(STORAGE_THEME, state.theme);
}

function applyLang(lang) {
  state.lang = lang === 'en' ? 'en' : 'zh';
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  localStorage.setItem(STORAGE_LANG, state.lang);
  $('langLabel').textContent = state.lang === 'zh' ? 'EN' : '中文';
  for (const node of document.querySelectorAll('[data-i18n]')) {
    node.textContent = t(node.getAttribute('data-i18n'));
  }
  $('searchInput').placeholder = t('searchPlaceholder');
  renderFilters();
  renderSpotlight();
  renderProjects();
  renderPillars();
  renderFooterSocials();
  if (state.activeModalId) openModal(state.activeModalId, false);
}

function renderSpotlight() {
  const stack = $('spotlightStack');
  stack.replaceChildren();
  const featured = state.projects.filter(p => p.featured).slice(0, 4);
  for (const p of featured) {
    const card = el('button', {
      type: 'button',
      class: 'spot-card',
      onclick: () => openModal(p.id),
    }, [
      el('div', { class: 'spot-thumb' }, [
        el('img', { src: p.preview, alt: p.title, loading: 'eager' }),
      ]),
      el('div', { class: 'spot-info' }, [
        el('div', { class: 'spot-top' }, [
          el('span', { class: 'spot-name', text: p.title }),
          el('span', { class: 'spot-ver', text: p.liveUrl ? 'LIVE' : p.version }),
        ]),
        el('div', { class: 'spot-sub', text: p.subtitle[state.lang] }),
      ]),
    ]);
    stack.appendChild(card);
  }
}

function updateFilterPill() {
  const bar = $('filterBar');
  const pill = $('filterPill');
  const active = bar.querySelector('.filter-btn[aria-selected="true"]');
  if (!active || !pill) return;
  pill.style.width = `${active.offsetWidth}px`;
  pill.style.transform = `translateX(${active.offsetLeft}px)`;
}

function renderFilters() {
  const bar = $('filterBar');
  const pill = $('filterPill');
  for (const btn of [...bar.querySelectorAll('.filter-btn')]) btn.remove();

  for (const cat of CATEGORIES) {
    const count = cat.id === 'all'
      ? state.projects.length
      : state.projects.filter(p => p.category === cat.id).length;
    const btn = el('button', {
      type: 'button',
      class: 'filter-btn',
      role: 'tab',
      'aria-selected': String(state.category === cat.id),
      onclick: () => {
        state.category = cat.id;
        for (const b of bar.querySelectorAll('.filter-btn')) {
          b.setAttribute('aria-selected', String(b === btn));
        }
        updateFilterPill();
        renderProjects();
      },
    }, [
      el('span', { text: cat[state.lang] }),
      el('span', { class: 'filter-count', text: String(count) }),
    ]);
    bar.appendChild(btn);
  }
  if (pill) requestAnimationFrame(updateFilterPill);
}

function matchesQuery(project, q) {
  if (!q) return true;
  const hay = [
    project.title,
    project.repo,
    project.subtitle.zh,
    project.subtitle.en,
    project.pitch.zh,
    project.pitch.en,
    project.language,
    ...project.tags,
  ].join(' ').toLowerCase();
  return q.split(/\s+/).filter(Boolean).every(term => hay.includes(term));
}

function renderProjects() {
  const grid = $('projectGrid');
  const empty = $('emptyState');
  const q = state.query.trim().toLowerCase();
  const list = state.projects.filter(p => (state.category === 'all' || p.category === state.category) && matchesQuery(p, q));

  grid.replaceChildren();
  empty.hidden = list.length > 0;

  for (const p of list) {
    if (p.private) {
      const privateCard=el('article',{class:'project-card private-project','data-id':p.id},[
        el('div',{class:'card-media private-media'},[
          el('div',{class:'card-media-badges'},[el('span',{class:'badge-glass',text:t('privateLabel')})]),
          el('img',{src:p.preview,alt:t('privateLabel'),loading:'eager',decoding:'async'})
        ]),
        el('div',{class:'card-body'},[
          el('h3',{class:'card-title',text:p.title}),
          el('p',{class:'card-subtitle',text:t('privateDesc')})
        ])
      ]);
      grid.appendChild(privateCard); continue;
    }
    const mediaBadges = [el('span', { class: 'badge-glass', text: p.version })];
    if (p.liveUrl) mediaBadges.push(el('span', { class: 'badge-glass badge-live', text: 'LIVE' }));

    const actions = [
      el('button', {
        type: 'button',
        class: 'mini-btn',
        text: t('btnInspect'),
        onclick: () => openModal(p.id),
      }),
    ];
    if (p.liveUrl) {
      actions.push(el('a', {
        class: 'mini-btn mini-btn-accent',
        href: p.liveUrl,
        target: '_blank',
        rel: 'noopener',
        text: t('btnLive'),
      }));
    }
    actions.push(el('a', {
      class: 'mini-btn',
      href: p.repoUrl,
      target: '_blank',
      rel: 'noopener',
      text: `${t('btnRepo')} ↗`,
    }));

    const card = el('article', { class: 'project-card', 'data-id': p.id }, [
      el('div', {
        class: 'card-media',
        role: 'button',
        tabindex: '0',
        'aria-label': `${p.title} preview`,
        onclick: () => openModal(p.id),
        onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(p.id); } },
      }, [
        el('div', { class: 'card-media-badges' }, mediaBadges),
        el('img', { src: p.preview, alt: p.title, loading: 'eager', decoding: 'async' }),
      ]),
      el('div', { class: 'card-body' }, [
        el('div', { class: 'card-header' }, [
          el('div', {}, [
            el('h3', { class: 'card-title', text: p.title }),
            el('p', { class: 'card-subtitle', text: p.subtitle[state.lang] }),
          ]),
          el('span', { class: 'card-stars', title: 'GitHub Stars' }, [
            svgIcon('star'),
            el('span', { text: String(p.stars) }),
          ]),
        ]),
        el('p', { class: 'card-pitch', text: p.pitch[state.lang] }),
        el('div', { class: 'card-tags' }, p.tags.map(tag => el('span', { class: 'tag-chip', text: tag }))),
        el('div', { class: 'card-footer' }, [
          el('span', { class: 'card-lang', text: p.language }),
          el('div', { class: 'card-actions' }, actions),
        ]),
      ]),
    ]);
    grid.appendChild(card);
  }
}

function renderPillars() {
  const grid = $('pillarsGrid');
  grid.replaceChildren();
  for (const item of PILLARS) {
    grid.appendChild(el('article', { class: 'pillar-card' }, [
      el('div', { class: 'pillar-icon' }, [svgIcon(item.icon)]),
      el('h3', { text: state.lang === 'zh' ? item.zhTitle : item.enTitle }),
      el('p', { text: state.lang === 'zh' ? item.zhBody : item.enBody }),
      el('div', { class: 'card-tags' }, item.tags.map(tag => el('span', { class: 'tag-chip', text: tag }))),
    ]));
  }
}

function renderFooterSocials() {
  const wrap = $('footerSocials');
  wrap.replaceChildren();
  for (const s of PROFILE.socials) {
    wrap.appendChild(el('a', {
      class: s.id === 'github' ? 'btn btn-primary' : 'btn btn-secondary',
      href: s.url,
      target: '_blank',
      rel: 'noopener',
      text: `${s.label} ↗`,
    }));
  }
}

let toastTimer = null;
function showToast(msg) {
  const box = $('toast');
  box.textContent = msg;
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; }, 2200);
}

function openModal(id, saveFocus = true) {
  const p = state.projects.find(item => item.id === id);
  if (!p || p.private) return;
  if (saveFocus) state.lastFocused = document.activeElement;
  state.activeModalId = id;

  $('modalImg').src = p.preview;
  $('modalImg').alt = p.title;
  $('modalTitle').textContent = p.title;
  $('modalSubtitle').textContent = p.subtitle[state.lang];
  $('modalPitch').textContent = p.pitch[state.lang];
  $('modalCloneCode').textContent = p.cloneCmd;

  const badges = $('modalBadges');
  badges.replaceChildren(
    el('span', { class: 'spot-ver', text: p.version }),
    el('span', { class: 'tag-chip', text: p.language }),
    el('span', { class: 'tag-chip', text: `★ ${p.stars}` }),
  );

  const list = $('modalHighlights');
  list.replaceChildren(...p.highlights[state.lang].map(line => el('li', { text: line })));

  const links = $('modalLinks');
  links.replaceChildren();
  if (p.liveUrl) {
    links.appendChild(el('a', { class: 'btn btn-primary', href: p.liveUrl, target: '_blank', rel: 'noopener', text: `${t('modalOpenLive')} ↗` }));
  }
  links.appendChild(el('a', { class: p.liveUrl ? 'btn btn-secondary' : 'btn btn-primary', href: p.repoUrl, target: '_blank', rel: 'noopener', text: `${t('modalOpenRepo')} ↗` }));
  links.appendChild(el('a', { class: 'btn btn-secondary', href: p.releaseUrl, target: '_blank', rel: 'noopener', text: `${t('modalOpenRelease')} (${p.version})` }));
  if (p.enReadmeUrl) links.appendChild(el('a', { class: 'btn btn-ghost', href: p.enReadmeUrl, target: '_blank', rel: 'noopener', text: t('modalOpenEn') }));
  links.appendChild(el('a', { class: 'btn btn-ghost', href: p.zhReadmeUrl, target: '_blank', rel: 'noopener', text: t('modalOpenZh') }));

  $('projectModal').hidden = false;
  document.body.style.overflow = 'hidden';
  if (saveFocus) $('modalClose').focus();
}

function closeModal() {
  if (!state.activeModalId) return;
  state.activeModalId = null;
  $('projectModal').hidden = true;
  document.body.style.overflow = '';
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

// Single-rAF Delegated Spotlight & Gentle 3D Tilt on Project Cards
function initCardInteractions() {
  const grid = $('projectGrid');
  let activeCard = null;
  let rafId = 0;
  let px = 0;
  let py = 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  grid.addEventListener('pointermove', e => {
    const card = e.target.closest('.project-card');
    if (activeCard && activeCard !== card) {
      activeCard.style.transform = '';
    }
    activeCard = card;
    if (!card) return;
    px = e.clientX;
    py = e.clientY;
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (!activeCard) return;
        const rect = activeCard.getBoundingClientRect();
        const x = px - rect.left;
        const y = py - rect.top;
        activeCard.style.setProperty('--mx', `${x}px`);
        activeCard.style.setProperty('--my', `${y}px`);
        if (!reduced && window.innerWidth > 780) {
          const rx = ((y / rect.height) - 0.5) * -4;
          const ry = ((x / rect.width) - 0.5) * 4;
          activeCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        }
      });
    }
  });

  grid.addEventListener('pointerleave', () => {
    if (activeCard) {
      activeCard.style.transform = '';
      activeCard = null;
    }
  });
}

// Interactive Hero Constellation Canvas (pauses when hidden / reduced motion)
function initHeroCanvas() {
  const canvas = $('heroCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let raf = 0;
  let pointer = { x: -9999, y: -9999 };
  const nodes = [];
  const NODE_COUNT = 34;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!nodes.length) {
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.5 + Math.random() * 1.8,
        });
      }
    }
  }

  function frame() {
    if (document.hidden) { raf = 0; return; }
    ctx.clearRect(0, 0, width, height);
    const dark = state.theme === 'midnight';
    const nodeColor = dark ? 'rgba(96, 165, 250, 0.45)' : 'rgba(37, 99, 235, 0.32)';
    const lineBase = dark ? '56, 189, 248' : '37, 99, 235';

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      const dxp = n.x - pointer.x;
      const dyp = n.y - pointer.y;
      const distP = Math.hypot(dxp, dyp);
      if (distP > 0 && distP < 140) {
        n.x += (dxp / distP) * 0.45;
        n.y += (dyp / distP) * 0.45;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * (dark ? 0.16 : 0.12);
          ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = nodeColor;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('pointermove', e => {
    const rect = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !raf) raf = requestAnimationFrame(frame);
  });
  raf = requestAnimationFrame(frame);
}

// Scroll Reveal & Top Scroll Progress Hairline
function initScrollEffects() {
  const bar = $('scrollProgress');
  const nav = document.querySelector('.navbar');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const progress = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    nav.classList.toggle('scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  for (const node of document.querySelectorAll('.reveal')) io.observe(node);
}

// Graceful Live GitHub API Hydration (cached in sessionStorage, safe fallback offline)
async function hydrateFromGitHub() {
  try {
    let data = null;
    const cached = sessionStorage.getItem(CACHE_GH_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.at < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
        data = parsed.repos;
      }
    }
    if (!data) {
      const res = await fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100`);
      if (!res.ok) return;
      data = await res.json();
      sessionStorage.setItem(CACHE_GH_KEY, JSON.stringify({ at: Date.now(), repos: data }));
    }
    const byName = new Map(data.map(r => [r.name, r]));
    let changed = false;
    for (const p of state.projects) {
      if (p.private) continue;
      const live = byName.get(p.repo);
      if (!live) continue;
      if (typeof live.stargazers_count === 'number' && live.stargazers_count !== p.stars) {
        p.stars = live.stargazers_count;
        changed = true;
      }
      if (typeof live.forks_count === 'number') p.forks = live.forks_count;
    }
    if (changed) renderProjects();
  } catch {
    // Offline or API rate-limited: static curated values remain cleanly intact.
  }
}

function bindEvents() {
  $('themeToggle').addEventListener('click', () => {
    applyTheme(state.theme === 'porcelain' ? 'midnight' : 'porcelain');
  });
  $('langToggle').addEventListener('click', () => {
    applyLang(state.lang === 'zh' ? 'en' : 'zh');
  });
  $('searchInput').addEventListener('input', e => {
    state.query = e.target.value;
    renderProjects();
  });
  $('modalClose').addEventListener('click', closeModal);
  $('projectModal').addEventListener('click', e => {
    if (e.target === $('projectModal')) closeModal();
  });
  $('copyCloneBtn').addEventListener('click', async () => {
    const cmd = $('modalCloneCode').textContent;
    try {
      await navigator.clipboard.writeText(cmd);
      showToast(t('modalCopied'));
    } catch {
      showToast(cmd);
    }
  });
  window.addEventListener('resize', () => requestAnimationFrame(updateFilterPill), { passive: true });
  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';
    if (e.key === 'Escape') {
      if (state.activeModalId) closeModal();
      else if (typing) { $('searchInput').value = ''; state.query = ''; renderProjects(); $('searchInput').blur(); }
      return;
    }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); $('searchInput').focus(); }
    else if (e.key === 't' || e.key === 'T') applyTheme(state.theme === 'porcelain' ? 'midnight' : 'porcelain');
    else if (e.key === 'l' || e.key === 'L') applyLang(state.lang === 'zh' ? 'en' : 'zh');
  });
}

applyTheme(state.theme);
applyLang(state.lang);
bindEvents();
initCardInteractions();
initHeroCanvas();
initScrollEffects();
hydrateFromGitHub();
