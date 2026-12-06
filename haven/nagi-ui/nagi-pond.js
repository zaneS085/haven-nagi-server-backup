/* ═══════════════════════════════════════════════════════════════════════════
   凪NAGI蛙蛙的大池塘 — Pond Theme Progressive Enhancer
   Works non-destructively on both auth (index.html) and app (app.html).
   Every visual swap is strictly scoped to the 4 Pond themes (nagi-moss,
   nagi-cocoa, nagi-mint, nagi-night) and restores cleanly when switching
   to any classic Haven theme or safe mode (?haven-safe-mode=1).
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__nagiPondInit) return;
  window.__nagiPondInit = true;

  let syncingDocTitle = false;
  function stripHavenTitlePrefix(raw) {
    const s = String(raw || '');
    const stripped = s.replace(/^(\(\d+\+?\)\s*)?Haven[:：]\s*/i, '$1');
    return stripped.trim() ? stripped : s;
  }
  function sanitizeDocTitle() {
    if (syncingDocTitle) return;
    const cur = document.title || '';
    const next = stripHavenTitlePrefix(cur);
    if (next !== cur) {
      syncingDocTitle = true;
      try { document.title = next; } finally { syncingDocTitle = false; }
    }
  }
  function installTitleSanitizer() {
    sanitizeDocTitle();
    const attach = () => {
      const titleEl = document.querySelector('head > title') || document.querySelector('title');
      if (!titleEl || titleEl.dataset.nagiTitleObs === '1') return;
      titleEl.dataset.nagiTitleObs = '1';
      new MutationObserver(sanitizeDocTitle).observe(titleEl, {
        childList: true, characterData: true, subtree: true,
      });
    };
    attach();
    if (document.head) {
      new MutationObserver(() => {
        attach();
        sanitizeDocTitle();
      }).observe(document.head, { childList: true });
    }
    document.addEventListener('haven:localechange', sanitizeDocTitle);
  }
  installTitleSanitizer();

  const NAGI_THEMES = ['nagi-moss', 'nagi-cocoa', 'nagi-mint', 'nagi-night'];
  const NAGI_SET = new Set(NAGI_THEMES);

  const THEME_META = {
    'nagi-moss':  { zh: '青苔小池', en: 'Moss Pond',   color: '#eceee9', wellColor: '#f3f5f0' },
    'nagi-cocoa': { zh: '奶霜可可', en: 'Cream Cocoa', color: '#efeae4', wellColor: '#f5f0ea' },
    'nagi-mint':  { zh: '薄荷纸张', en: 'Mint Paper',  color: '#e5efe9', wellColor: '#eef5f1' },
    'nagi-night': { zh: '夜色可可', en: 'Night Cocoa', color: '#161413', wellColor: '#181615' },
  };

  const CURATED_PACKS = [
    {
      key: 'NAGI蛙蛙',
      labelZh: '蛙蛙',
      labelEn: 'Frog',
      names: [
        'nagi_love', 'nagi_laugh', 'nagi_hug', 'nagi_shy',
        'nagi_thumbsup', 'nagi_sleepy', 'nagi_peek', 'nagi_snack',
      ],
    },
    {
      key: '熊耳可可',
      labelZh: '可可',
      labelEn: 'Cocoa',
      names: [
        'cocoa_hug', 'cocoa_laugh', 'cocoa_happy', 'cocoa_shy',
        'cocoa_thumbsup', 'cocoa_cookie', 'cocoa_peek', 'cocoa_heart',
      ],
    },
  ];

  const ICONS = {
    user:     '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    lock:     '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    discord:  '<path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>',
    leaf:     '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    plus:     '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    pencil:   '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',
    copy:     '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search:   '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    pin:      '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    image:    '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    thread:   '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/>',
    sort:     '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
    list:     '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    users:    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chat:     '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    palette:  '<circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    gamepad:  '<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
    frame:    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10.2" r="2.7"/><path d="M7.3 17.6a5.8 5.8 0 0 1 9.4 0"/><path d="M19 2.5v3M17.5 4h3" stroke-width="1.6"/>',
    volume:        '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    volumeOff:     '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
    mic:           '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',
    micOff:        '<line x1="2" y1="2" x2="22" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',
    headphones:    '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    headphonesOff: '<path d="M21 14h-1.343"/><path d="M9.128 3.47A9 9 0 0 1 21 12v3.343"/><path d="M2 2 22 22"/><path d="M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3"/><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364"/>',
    camera:        '<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    monitor:       '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    stopSquare:    '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    music:         '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    disc:          '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>',
    phone:         '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    phoneOff:      '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="22" y1="2" x2="2" y2="22"/>',
    refresh:  '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>',
    barChart:      '<line x1="6" y1="18" x2="6" y2="12"/><line x1="12" y1="18" x2="12" y2="6"/><line x1="18" y1="18" x2="18" y2="14"/>',
    close:         '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    grid:          '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chevronLeft:   '<polyline points="15 18 9 12 15 6"/>',
    chevronRight:  '<polyline points="9 18 15 12 9 6"/>',
    snowflake:     '<line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>',
    link:          '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    externalLink:  '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  };

  function svg(name, extraClass) {
    const cls = ['nagi-svg', extraClass || '', name === 'discord' ? 'fill' : ''].filter(Boolean).join(' ');
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') || '';
  }

  function isNagiTheme(theme) {
    return NAGI_SET.has(theme !== undefined ? theme : currentTheme());
  }

  function isZh() {
    const lang = (window.i18n && window.i18n.locale)
      || document.documentElement.lang
      || navigator.language
      || '';
    return /^zh/i.test(lang);
  }

  function themeLabel(id) {
    const meta = THEME_META[id];
    if (!meta) return id;
    return isZh() ? meta.zh : meta.en;
  }

  function prefersReducedMotion() {
    return document.documentElement.classList.contains('reduce-motion')
      || (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  let themeSwitchTimer = null;
  function pulseThemeTransition() {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add('nagi-theme-switching');
    if (themeSwitchTimer) clearTimeout(themeSwitchTimer);
    themeSwitchTimer = setTimeout(() => {
      themeSwitchTimer = null;
      document.documentElement.classList.remove('nagi-theme-switching');
    }, 300);
  }

  function selectTheme(themeId) {
    if (!themeId) return;
    if (document.documentElement.hasAttribute('data-haven-safe-mode')) return;
    pulseThemeTransition();
    // Prefer clicking the real wired .theme-btn so theme.js saves localStorage,
    // emits set-preference over Socket.IO, clears custom vars & updates effects.
    const btn = document.querySelector(`.theme-btn[data-theme="${CSS.escape(themeId)}"]`)
      || window.app?._themeCards?.get(themeId)?.querySelector('.theme-btn');
    if (btn && !btn.disabled) {
      btn.click();
      return;
    }
    if (typeof window.applyThemeFromServer === 'function') {
      window.applyThemeFromServer(themeId, true);
      if (window.app?.socket?.connected) {
        window.app.socket.emit('set-preference', { key: 'theme', value: themeId });
      }
    }
  }

  function syncMetaThemeColor() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    if (!meta.dataset.nagiOrig) {
      meta.dataset.nagiOrig = meta.getAttribute('content') || '#1a1a2e';
    }
    const t = currentTheme();
    if (THEME_META[t]) {
      const isAuthDoc = document.documentElement.classList.contains('auth-root')
        || document.body?.classList.contains('auth-page');
      const useWell = !isAuthDoc && window.innerWidth <= 768 && THEME_META[t].wellColor;
      meta.setAttribute('content', useWell ? THEME_META[t].wellColor : THEME_META[t].color);
    } else {
      meta.setAttribute('content', meta.dataset.nagiOrig);
    }
  }

  /* ── Auth / Login Page Enhancer ─────────────────────────────────────────── */

  function initAuthPage() {
    const card = document.querySelector('.auth-card');
    if (!card) return;

    // 1. Sleeping NAGI/Cocoa mascot resting flush on top border of login card (tap for cozy reaction)
    let authMascot = card.querySelector('.nagi-auth-mascot');
    let authMascotImg = authMascot?.querySelector('img') || null;
    if (!authMascot) {
      authMascot = document.createElement('div');
      authMascot.className = 'nagi-auth-mascot';
      authMascot.setAttribute('aria-hidden', 'true');
      const authZzz = document.createElement('span');
      authZzz.className = 'nagi-auth-mascot-zzz';
      authZzz.setAttribute('aria-hidden', 'true');
      authZzz.innerHTML = '<i>z</i><i>z</i><i>Z</i>';
      authMascotImg = document.createElement('img');
      authMascotImg.src = '/nagi/nagi-sleep.png';
      authMascotImg.alt = '';
      authMascotImg.decoding = 'async';
      authMascot.append(authZzz, authMascotImg);
      card.insertBefore(authMascot, card.firstChild);

      let authWiggleTimer = null;
      const clearAuthPoke = () => {
        if (authWiggleTimer) { clearTimeout(authWiggleTimer); authWiggleTimer = null; }
        authMascot.classList.remove('is-poked');
      };
      authMascotImg.addEventListener('animationend', (e) => {
        if (e.animationName === 'nagi-mascot-boop') clearAuthPoke();
      });
      authMascot.addEventListener('click', () => {
        if (!isNagiTheme()) return;
        clearAuthPoke();
        void authMascotImg.offsetWidth;
        authMascot.classList.add('is-poked');
        authWiggleTimer = setTimeout(clearAuthPoke, 560);
        const pop = document.createElement('span');
        pop.className = 'nagi-auth-zzz';
        const lines = isZh() ? ['zZz…', '呼呼~', '晚安蛙 ✦', '欢迎回家'] : ['zZz…', 'cozy~', 'hi! ✦'];
        pop.textContent = lines[Math.floor(Math.random() * lines.length)];
        authMascot.appendChild(pop);
        setTimeout(() => pop.remove(), 1250);
      });
    }

    function syncAuthMascotSprite() {
      if (!authMascotImg) return;
      const desired = currentTheme() === 'nagi-cocoa'
        ? '/nagi/cocoa-sleep.png'
        : '/nagi/nagi-sleep.png';
      if (authMascotImg.getAttribute('src') !== desired) {
        authMascotImg.setAttribute('src', desired);
      }
    }

    // 2. Promote server name into .auth-header h1 cleanly (reversible)
    let fetchedServerName = '';
    const h1 = card.querySelector('.auth-header h1');
    const serverTitleEl = document.getElementById('server-title');
    if (h1 && !h1.dataset.nagiOrig) {
      h1.dataset.nagiOrig = h1.textContent;
    }

    function syncAuthHeading() {
      if (!h1) return;
      const titleText = (serverTitleEl?.textContent || '').trim();
      const rawTitle = (document.title || '').trim();
      const docMatch = rawTitle.match(/^Haven[:：]\s*(.+)$/i);
      const docCandidate = docMatch
        ? docMatch[1].trim()
        : (rawTitle && !/^haven(\s*[|·\-]\s*.*)?$/i.test(rawTitle) ? rawTitle : '');
      const candidate = fetchedServerName || titleText || docCandidate;
      const hasCustomName = candidate && candidate.toLowerCase() !== 'haven';

      if (isNagiTheme() && hasCustomName) {
        if (h1.textContent !== candidate) h1.textContent = candidate;
        if (serverTitleEl) {
          const dup = !titleText || titleText === candidate;
          serverTitleEl.style.display = dup ? 'none' : '';
          serverTitleEl.dataset.nagiDup = dup ? '1' : '';
        }
      } else {
        if (h1.dataset.nagiOrig && h1.textContent !== h1.dataset.nagiOrig) {
          h1.textContent = h1.dataset.nagiOrig;
        }
        if (serverTitleEl && serverTitleEl.dataset.nagiDup === '1') {
          serverTitleEl.style.display = '';
          serverTitleEl.dataset.nagiDup = '';
        }
      }
    }

    fetch('/api/public-config')
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (!d) return;
        const name = (d.server_name || '').trim();
        if (name && name.toLowerCase() !== 'haven') {
          fetchedServerName = name;
          syncAuthHeading();
        }
      })
      .catch(() => {});

    if (serverTitleEl) {
      new MutationObserver(syncAuthHeading).observe(serverTitleEl, {
        childList: true, characterData: true, subtree: true,
      });
    }

    // 3. Leading icons & placeholders on login fields (compatible with password-eye.js)
    function wrapField(inputId, iconName, phZh, phEn) {
      const input = document.getElementById(inputId);
      if (!input) return;
      if (!input.closest('.nagi-input-wrap')) {
        const target = input.closest('.haven-pw-wrap') || input;
        const wrap = document.createElement('span');
        wrap.className = 'nagi-input-wrap';
        const icon = document.createElement('span');
        icon.className = 'nagi-input-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = svg(iconName, 'sm');
        target.parentNode.insertBefore(wrap, target);
        wrap.appendChild(icon);
        wrap.appendChild(target);
      }
      if (!input.getAttribute('placeholder') || input.dataset.nagiPh === '1') {
        input.setAttribute('placeholder', isZh() ? phZh : phEn);
        input.dataset.nagiPh = '1';
      }
    }

    function syncAuthFields() {
      wrapField('login-username', 'user', '输入用户名', 'Enter username');
      wrapField('login-password', 'lock', '输入密码', 'Enter password');
    }

    // 4. Discord OIDC divider + monochrome Discord mark
    const oidcSection = document.getElementById('oidc-login-section');
    const oidcBtn = document.getElementById('oidc-login-btn');
    let orDivider = null;
    if (oidcSection && oidcBtn) {
      orDivider = oidcSection.querySelector('.nagi-or-divider');
      if (!orDivider) {
        orDivider = document.createElement('div');
        orDivider.className = 'nagi-or-divider';
        orDivider.innerHTML = '<span></span>';
        oidcSection.insertBefore(orDivider, oidcBtn);
      }
    }

    function ensureDiscordMark(btn) {
      if (!btn || !isNagiTheme()) {
        btn?.querySelector('.nagi-discord-mark')?.remove();
        return;
      }
      if (btn.querySelector('.nagi-discord-mark')) return;
      const mark = document.createElement('span');
      mark.className = 'nagi-discord-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.innerHTML = svg('discord', 'sm');
      btn.insertBefore(mark, btn.firstChild);
    }

    function syncDiscordButtons() {
      if (orDivider) {
        const span = orDivider.querySelector('span');
        if (span) span.textContent = isZh() ? '或' : 'or';
      }
      if (oidcBtn) ensureDiscordMark(oidcBtn);
      const regDiscordBtn = document.querySelector('#register-form > button.btn-primary[type="button"]');
      if (regDiscordBtn) ensureDiscordMark(regDiscordBtn);
    }

    if (oidcBtn) {
      new MutationObserver(() => {
        if (isNagiTheme() && !oidcBtn.querySelector('.nagi-discord-mark')) {
          ensureDiscordMark(oidcBtn);
        }
      }).observe(oidcBtn, { childList: true });
    }
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
      new MutationObserver(syncDiscordButtons).observe(registerForm, { childList: true });
    }

    // 5. Strictly 4 tactile circular Pond swatches on login/register (other themes live in Settings)
    const themeBar = document.getElementById('auth-theme-bar');
    let pruningThemeBar = false;
    function pruneAuthThemeBar() {
      if (!themeBar || pruningThemeBar) return;
      pruningThemeBar = true;
      try {
        [...themeBar.children].forEach(el => {
          const id = el.dataset?.theme;
          if (el.classList?.contains('theme-btn') && id && NAGI_SET.has(id)) {
            el.classList.add('nagi-swatch-btn');
          } else {
            el.remove();
          }
        });
      } finally {
        pruningThemeBar = false;
      }
    }
    if (themeBar) {
      pruneAuthThemeBar();
      themeBar.addEventListener('click', (e) => {
        if (e.target.closest('.nagi-swatch-btn')) pulseThemeTransition();
      }, true);
      new MutationObserver(() => {
        pruneAuthThemeBar();
        syncAuthThemeBarLabels();
      }).observe(themeBar, { childList: true });
    }

    function syncAuthThemeBarLabels() {
      if (!themeBar) return;
      NAGI_THEMES.forEach(id => {
        const btn = themeBar.querySelector(`.theme-btn[data-theme="${id}"]`);
        if (!btn) return;
        const label = themeLabel(id);
        btn.title = label;
        btn.setAttribute('aria-label', label);
      });
    }

    function syncAllAuth() {
      syncMetaThemeColor();
      syncAuthMascotSprite();
      syncAuthHeading();
      syncAuthFields();
      syncDiscordButtons();
      pruneAuthThemeBar();
      syncAuthThemeBarLabels();
      if (isNagiTheme()) {
        const ssoTab = document.querySelector('.auth-tab[data-tab="sso"]');
        if (ssoTab && ssoTab.classList.contains('active')) {
          document.querySelector('.auth-tab[data-tab="login"]')?.click();
        }
      }
    }

    syncAllAuth();
    // Re-sync once i18n/auth.js finishes translating labels
    setTimeout(syncAllAuth, 120);
    setTimeout(syncAllAuth, 500);

    document.addEventListener('haven:theme-applied', syncAllAuth);
    document.getElementById('auth-lang-select')?.addEventListener('change', () => {
      setTimeout(syncAllAuth, 60);
    });
    new MutationObserver(syncAllAuth).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'lang'],
    });
  }

  /* ── Main App Page Enhancer ─────────────────────────────────────────────── */

  function initAppPage() {
    const appBody = document.getElementById('app-body');
    const serverBar = document.getElementById('server-bar');
    const rightSidebar = document.getElementById('right-sidebar');
    const themePopup = document.getElementById('theme-popup');
    const sidebarBottomBar = document.querySelector('.sidebar-bottom-bar');
    const messageArea = document.getElementById('message-area');
    const messageInputArea = document.getElementById('message-input-area');
    const messageInput = document.getElementById('message-input');

    // 0a. Disable Sidebar Layout switcher & *Layout.plugin.js plugins (always stay on Original layout)
    const LAYOUT_PLUGIN_RE = /Layout\.plugin\.js$/i;
    function purgeSidebarLayoutStorage() {
      try {
        const rawEnabled = localStorage.getItem('haven_enabled_plugins');
        if (rawEnabled) {
          const arr = JSON.parse(rawEnabled);
          if (Array.isArray(arr)) {
            const cleaned = arr.filter(f => typeof f === 'string' && !LAYOUT_PLUGIN_RE.test(f));
            if (cleaned.length !== arr.length) {
              localStorage.setItem('haven_enabled_plugins', JSON.stringify(cleaned));
            }
          }
        }
      } catch { /* ignore storage errors */ }
      try {
        const rawData = localStorage.getItem('haven_plugin_data');
        if (rawData) {
          const obj = JSON.parse(rawData);
          if (obj && typeof obj === 'object') {
            let changed = false;
            for (const key of Object.keys(obj)) {
              if (/Layout$/i.test(key) && obj[key] && obj[key].layoutOn !== '0') {
                obj[key].layoutOn = '0';
                changed = true;
              }
            }
            if (changed) localStorage.setItem('haven_plugin_data', JSON.stringify(obj));
          }
        }
      } catch { /* ignore storage errors */ }
    }

    function disableSidebarLayoutPlugins() {
      purgeSidebarLayoutStorage();
      const sub = document.getElementById('layout-style-subsection');
      if (sub) {
        sub.hidden = true;
        sub.setAttribute('aria-hidden', 'true');
        sub.style.display = 'none';
      }
      const loader = window.HavenPluginLoader;
      if (!loader) return;
      if (typeof loader.enablePlugin === 'function' && !loader.enablePlugin._nagiLayoutGuarded) {
        const origEnable = loader.enablePlugin;
        const guarded = function (file) {
          if (typeof file === 'string' && LAYOUT_PLUGIN_RE.test(file)) return;
          return origEnable.apply(this, arguments);
        };
        guarded._nagiLayoutGuarded = true;
        try { loader.enablePlugin = guarded; } catch { /* read-only prop */ }
      }
      const loaded = loader.loadedPlugins;
      if (loaded && typeof loaded.entries === 'function') {
        let removedAny = false;
        for (const [file, rec] of [...loaded.entries()]) {
          if (!LAYOUT_PLUGIN_RE.test(file)) continue;
          try { rec?.instance?._disengage?.(); } catch { /* ignore */ }
          if (rec?.enabled && typeof loader.disablePlugin === 'function') {
            try { loader.disablePlugin(file); } catch { /* ignore */ }
          }
          loaded.delete(file);
          removedAny = true;
        }
        const owner = document.documentElement.getAttribute('data-haven-layout-owner');
        if (owner && /Layout$/i.test(owner)) {
          try { window.HavenApi?.Layout?.release?.(owner); } catch { /* ignore */ }
          document.documentElement.removeAttribute('data-haven-layout-owner');
        }
        if (removedAny && typeof loader.renderPluginUI === 'function') {
          try { loader.renderPluginUI(); } catch { /* ignore */ }
        }
      }
    }

    disableSidebarLayoutPlugins();
    document.addEventListener('haven:plugins-loaded', disableSidebarLayoutPlugins);
    document.addEventListener('haven:layout-owner-change', disableSidebarLayoutPlugins);

    // 0. Ensure Join / Create Channel & mobile inline Servers stay collapsed when default or saved '1'
    [
      ['mobile-servers-arrow', 'mobile-servers-row', 'haven_mobile_servers_collapsed'],
      ['join-section-arrow', 'join-section-body', 'haven_join_collapsed'],
      ['create-section-arrow', 'create-section-body', 'haven_create_collapsed'],
    ].forEach(([arrowId, bodyId, key]) => {
      try {
        const val = localStorage.getItem(key);
        if (val === null || val === '1') {
          if (val === null) localStorage.setItem(key, '1');
          document.getElementById(arrowId)?.classList.add('collapsed');
          document.getElementById(bodyId)?.classList.add('collapsed');
        }
      } catch { /* ignore storage errors */ }
    });

    // 0b. Peeking NAGI mascot beside the server / pond title inside .sidebar-header (interactive shy wiggle)
    const sidebarHeader = document.querySelector('.sidebar-header');
    const brandEl = sidebarHeader?.querySelector('.brand');
    if (sidebarHeader && brandEl && !sidebarHeader.querySelector('.nagi-brand-peek')) {
      const peek = document.createElement('span');
      peek.className = 'nagi-brand-peek';
      peek.setAttribute('aria-hidden', 'true');
      const img = document.createElement('img');
      img.src = '/nagi/nagi-brand-peek.png?v=1';
      img.alt = '';
      img.decoding = 'async';
      peek.appendChild(img);
      brandEl.insertAdjacentElement('afterend', peek);

      let brandPopTimer = null;
      peek.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isNagiTheme()) return;
        peek.classList.remove('is-booped');
        void peek.offsetWidth;
        peek.classList.add('is-booped');
        if (brandPopTimer) clearTimeout(brandPopTimer);
        brandPopTimer = setTimeout(() => peek.classList.remove('is-booped'), 560);
      });
    }

    // 0c. Desktop Instagram-style hover-expand overlay drawer (.sidebar)
    const leftSidebar = document.querySelector('aside.sidebar');
    const mainEl = document.querySelector('main.main');
    const channelCtxMenu = document.getElementById('channel-ctx-menu');
    document.getElementById('nagi-left-sidebar-toggle')?.remove();
    leftSidebar?.classList.remove('nagi-collapsed');
    appBody?.classList.remove('nagi-left-collapsed');
    try { localStorage.removeItem('haven_left_sidebar_collapsed'); } catch { /* ignore */ }

    let railEdgeCue = serverBar?.querySelector('.nagi-rail-edge-cue') || null;
    if (serverBar && !railEdgeCue) {
      railEdgeCue = document.createElement('span');
      railEdgeCue.className = 'nagi-rail-edge-cue';
      railEdgeCue.setAttribute('aria-hidden', 'true');
      serverBar.appendChild(railEdgeCue);
    }

    function syncRailUnreadCue() {
      if (!railEdgeCue) return;
      let hasUnread = false;
      const dmBadge = document.getElementById('dm-unread-badge');
      if (dmBadge && dmBadge.style.display !== 'none' && (dmBadge.textContent || '').trim() && (dmBadge.textContent || '').trim() !== '0') {
        hasUnread = true;
      }
      if (!hasUnread && leftSidebar) {
        const badges = leftSidebar.querySelectorAll('.unread-badge, .channel-unread-badge, .dm-unread-count');
        for (const b of badges) {
          const txt = (b.textContent || '').trim();
          if (b.style.display !== 'none' && txt && txt !== '0') {
            hasUnread = true;
            break;
          }
        }
      }
      railEdgeCue.classList.toggle('has-unread', hasUnread);
    }

    const channelListEl = document.getElementById('channel-list');
    const dmListEl = document.getElementById('dm-list');
    const dmUnreadBadgeEl = document.getElementById('dm-unread-badge');
    if (channelListEl) {
      new MutationObserver(syncRailUnreadCue).observe(channelListEl, { childList: true, subtree: true, attributes: true, characterData: true });
    }
    if (dmListEl) {
      new MutationObserver(syncRailUnreadCue).observe(dmListEl, { childList: true, subtree: true, attributes: true, characterData: true });
    }
    if (dmUnreadBadgeEl) {
      new MutationObserver(syncRailUnreadCue).observe(dmUnreadBadgeEl, { attributes: true, characterData: true, childList: true });
    }

    let hoverOpenTimer = null;
    let hoverCloseTimer = null;
    let pointerOverRail = false;
    let pointerOverSidebar = false;

    const SIDEBAR_POPUP_SELECTOR = [
      '#theme-popup',
      '#channel-ctx-menu',
      '.context-menu',
      '.status-picker-menu',
      '.status-picker-popover',
      '[id*="status-picker"]',
      '[id*="status-menu"]',
      '#user-status-dropdown',
      '#mentions-panel',
      '#mentions-popover',
      '.dm-sort-menu',
    ].join(',');

    function isHoverDrawerActive() {
      return isNagiTheme() && window.innerWidth >= 769 && !!leftSidebar && !!serverBar;
    }

    function isElVisible(el) {
      if (!el || el.hidden) return false;
      if (el.style && el.style.display === 'none') return false;
      const cs = getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0;
    }

    function isSidebarLocked() {
      if (!leftSidebar) return false;
      const ae = document.activeElement;
      if (ae && leftSidebar.contains(ae)) {
        const tag = ae.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || ae.isContentEditable) {
          return true;
        }
      }
      if (themePopup && themePopup.style.display !== 'none') return true;
      if (channelCtxMenu && channelCtxMenu.style.display !== 'none') return true;
      const popups = document.querySelectorAll(SIDEBAR_POPUP_SELECTOR);
      for (const p of popups) {
        if (p === themePopup || p === channelCtxMenu) continue;
        if (isElVisible(p)) return true;
      }
      return false;
    }

    let inertTimer = null;
    let wantHoverOpen = false;

    function clearInertTimer() {
      if (inertTimer) { clearTimeout(inertTimer); inertTimer = null; }
    }

    function setHoverSidebarOpen(open) {
      if (!leftSidebar) return;
      clearInertTimer();
      const hoverMode = isHoverDrawerActive();
      const next = !!open && hoverMode;
      wantHoverOpen = next;
      if (!hoverMode) {
        leftSidebar.classList.remove('nagi-hover-open');
        if (appBody) appBody.classList.remove('nagi-sidebar-hover-open');
        leftSidebar.removeAttribute('aria-hidden');
        if ('inert' in leftSidebar) leftSidebar.inert = false;
        return;
      }
      if (next) {
        // Clear inert before adding .nagi-hover-open so Chromium never flushes
        // accessibility/style state mid-transition and skips the opening slide.
        leftSidebar.setAttribute('aria-hidden', 'false');
        const wasInert = 'inert' in leftSidebar && leftSidebar.inert;
        if (wasInert) {
          leftSidebar.inert = false;
          requestAnimationFrame(() => {
            if (!wantHoverOpen || !isHoverDrawerActive()) return;
            leftSidebar.classList.add('nagi-hover-open');
            if (appBody) appBody.classList.add('nagi-sidebar-hover-open');
          });
        } else {
          leftSidebar.classList.add('nagi-hover-open');
          if (appBody) appBody.classList.add('nagi-sidebar-hover-open');
        }
      } else {
        leftSidebar.classList.remove('nagi-hover-open');
        if (appBody) appBody.classList.remove('nagi-sidebar-hover-open');
        leftSidebar.setAttribute('aria-hidden', 'true');
        if ('inert' in leftSidebar) {
          inertTimer = setTimeout(() => {
            inertTimer = null;
            if (isHoverDrawerActive() && !leftSidebar.classList.contains('nagi-hover-open')) {
              leftSidebar.inert = true;
            }
          }, 300);
        }
      }
    }

    function cancelHoverTimers() {
      if (hoverOpenTimer) { clearTimeout(hoverOpenTimer); hoverOpenTimer = null; }
      if (hoverCloseTimer) { clearTimeout(hoverCloseTimer); hoverCloseTimer = null; }
    }

    function openHoverSidebar(delayMs) {
      if (!isHoverDrawerActive()) return;
      if (hoverCloseTimer) { clearTimeout(hoverCloseTimer); hoverCloseTimer = null; }
      if (leftSidebar.classList.contains('nagi-hover-open')) return;
      if (!delayMs) {
        if (hoverOpenTimer) { clearTimeout(hoverOpenTimer); hoverOpenTimer = null; }
        setHoverSidebarOpen(true);
        return;
      }
      if (hoverOpenTimer) clearTimeout(hoverOpenTimer);
      hoverOpenTimer = setTimeout(() => {
        hoverOpenTimer = null;
        if (pointerOverRail || pointerOverSidebar || isSidebarLocked()) {
          setHoverSidebarOpen(true);
        }
      }, delayMs);
    }

    function scheduleCloseHoverSidebar(delayMs = 240) {
      if (hoverOpenTimer) { clearTimeout(hoverOpenTimer); hoverOpenTimer = null; }
      if (hoverCloseTimer) clearTimeout(hoverCloseTimer);
      hoverCloseTimer = setTimeout(() => {
        hoverCloseTimer = null;
        if (!isHoverDrawerActive()) {
          setHoverSidebarOpen(false);
          return;
        }
        if (pointerOverRail || pointerOverSidebar || isSidebarLocked()) return;
        setHoverSidebarOpen(false);
      }, delayMs);
    }

    function closeHoverSidebarImmediate() {
      cancelHoverTimers();
      pointerOverRail = false;
      pointerOverSidebar = false;
      if (themePopup && themePopup.style.display !== 'none') {
        themePopup.style.display = 'none';
      }
      setHoverSidebarOpen(false);
    }

    if (serverBar && leftSidebar) {
      serverBar.addEventListener('mouseenter', () => {
        pointerOverRail = true;
        // Pre-warm non-inert compositor layer before the 35ms open timer fires
        if (isHoverDrawerActive() && 'inert' in leftSidebar && leftSidebar.inert) {
          clearInertTimer();
          leftSidebar.inert = false;
        }
        openHoverSidebar(35);
      });
      serverBar.addEventListener('mouseleave', () => {
        pointerOverRail = false;
        scheduleCloseHoverSidebar(240);
      });
      // Touch / click on bare rail space toggles drawer for touch-capable laptops/tablets
      serverBar.addEventListener('click', (e) => {
        if (!isHoverDrawerActive()) return;
        if (e.target.closest('button, a, input, [role="button"], .server-icon')) return;
        if (leftSidebar.classList.contains('nagi-hover-open')) {
          closeHoverSidebarImmediate();
        } else {
          openHoverSidebar(0);
        }
      });

      leftSidebar.addEventListener('mouseenter', () => {
        pointerOverSidebar = true;
        openHoverSidebar(0);
      });
      leftSidebar.addEventListener('mouseleave', () => {
        pointerOverSidebar = false;
        scheduleCloseHoverSidebar(240);
      });
      leftSidebar.addEventListener('focusin', () => {
        if (isHoverDrawerActive() && isSidebarLocked()) {
          openHoverSidebar(0);
        }
      });
      leftSidebar.addEventListener('focusout', () => {
        if (!isHoverDrawerActive()) return;
        setTimeout(() => {
          if (!pointerOverRail && !pointerOverSidebar && !isSidebarLocked()) {
            scheduleCloseHoverSidebar(240);
          }
        }, 0);
      });

      document.addEventListener('mouseleave', () => {
        if (!isHoverDrawerActive()) return;
        pointerOverRail = false;
        pointerOverSidebar = false;
        scheduleCloseHoverSidebar(240);
      });

      document.addEventListener('pointerdown', (e) => {
        if (!isHoverDrawerActive()) return;
        if (!leftSidebar.classList.contains('nagi-hover-open')) return;
        const target = e.target;
        if (serverBar.contains(target) || leftSidebar.contains(target)) return;
        if (target.closest && target.closest(SIDEBAR_POPUP_SELECTOR)) return;
        closeHoverSidebarImmediate();
      }, true);

      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !isHoverDrawerActive()) return;
        if (!leftSidebar.classList.contains('nagi-hover-open')) return;
        if (themePopup && themePopup.style.display !== 'none') {
          themePopup.style.display = 'none';
          return;
        }
        closeHoverSidebarImmediate();
      });

      window.addEventListener('resize', () => {
        syncHoverDrawerState();
      });
    }

    function syncHoverDrawerState() {
      if (!leftSidebar) return;
      const hoverMode = isHoverDrawerActive();
      if (!hoverMode) {
        if (leftSidebar.classList.contains('nagi-hover-open')) {
          closeHoverSidebarImmediate();
        } else {
          leftSidebar.removeAttribute('aria-hidden');
          if ('inert' in leftSidebar) leftSidebar.inert = false;
        }
      } else {
        const isOpen = leftSidebar.classList.contains('nagi-hover-open');
        leftSidebar.setAttribute('aria-hidden', String(!isOpen));
        if (!inertTimer && !pointerOverRail && 'inert' in leftSidebar) {
          leftSidebar.inert = !isOpen;
        }
      }
      syncRailUnreadCue();
    }

    // 1. Slim rail top (Settings) & bottom (Members, Avatar Frame Studio) quick-action clusters
    let frameStudioModPromise = null;
    let frameStudioObserved = false;
    function launchFrameStudio() {
      closeHoverSidebarImmediate();
      dismissMobileKeyboard();
      if (appBody?.classList.contains('mobile-sidebar-open')) {
        document.getElementById('mobile-overlay')?.click();
      }
      if (!frameStudioModPromise) {
        frameStudioModPromise = import('/js/nagi-frame-studio.js').catch(err => {
          frameStudioModPromise = null;
          console.error('[NagiPond] Failed to load Frame Studio:', err);
          window.app?._showToast?.(
            isZh() ? '头像框生成器加载失败，请刷新重试' : 'Failed to load Avatar Frame Studio',
            'error'
          );
          return null;
        });
      }
      frameStudioModPromise.then(mod => {
        if (mod && typeof mod.openFrameStudio === 'function') {
          mod.openFrameStudio();
          const fsModal = document.getElementById('nagi-frame-studio-modal');
          if (fsModal && !frameStudioObserved) {
            frameStudioObserved = true;
            new MutationObserver(syncRailState).observe(fsModal, {
              attributes: true, attributeFilter: ['style', 'class'],
            });
          }
          syncRailState();
        }
      });
    }

    // Repurpose legacy #activities-btn into Avatar Frame Studio across all themes
    const activitiesBtn = document.getElementById('activities-btn');
    if (activitiesBtn && activitiesBtn.dataset.nagiFrameWired !== '1') {
      activitiesBtn.dataset.nagiFrameWired = '1';
      activitiesBtn.removeAttribute('data-i18n-title');
      activitiesBtn.innerHTML = svg('frame', 'sm');
      activitiesBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        launchFrameStudio();
      }, true);
    }

    function syncFrameStudioTriggerLabel() {
      if (!activitiesBtn) return;
      const label = isZh() ? '头像框生成器' : 'Avatar Frame Studio';
      activitiesBtn.title = label;
      activitiesBtn.setAttribute('aria-label', label);
      if (!activitiesBtn.querySelector('svg.nagi-svg')) {
        activitiesBtn.innerHTML = svg('frame', 'sm');
      }
    }

    const EXTERNAL_LINK_URL = 'https://mtf.wiki/zh-cn';
    let linkGateOverlay = null;
    let linkGateCloseTimer = null;
    let linkGateReturnFocus = null;

    function syncLinkGateText() {
      if (!linkGateOverlay) return;
      const zh = isZh();
      const eyebrow = linkGateOverlay.querySelector('.nagi-link-eyebrow');
      const closeBtn = linkGateOverlay.querySelector('.nagi-link-close');
      const cancelBtn = linkGateOverlay.querySelector('.nagi-link-cancel');
      const goLabel = linkGateOverlay.querySelector('.nagi-link-go-label');
      if (eyebrow) eyebrow.textContent = zh ? '即将离开池塘 · MtF.wiki' : 'Leaving Pond · MtF.wiki';
      if (closeBtn) {
        const cl = zh ? '关闭' : 'Close';
        closeBtn.title = cl;
        closeBtn.setAttribute('aria-label', cl);
      }
      if (cancelBtn) cancelBtn.textContent = zh ? '暂不前往' : 'Stay here';
      if (goLabel) goLabel.textContent = zh ? '继续前往' : 'Continue';
    }

    function closeLinkGate(restoreFocus) {
      if (!linkGateOverlay) return;
      linkGateOverlay.classList.remove('is-open');
      if (linkGateCloseTimer) clearTimeout(linkGateCloseTimer);
      linkGateCloseTimer = setTimeout(() => {
        linkGateCloseTimer = null;
        if (linkGateOverlay && !linkGateOverlay.classList.contains('is-open')) {
          linkGateOverlay.style.display = 'none';
        }
        syncRailState();
      }, 220);
      syncRailState();
      if (restoreFocus && linkGateReturnFocus && typeof linkGateReturnFocus.focus === 'function') {
        try { linkGateReturnFocus.focus({ preventScroll: true }); } catch { /* ignore */ }
      }
      linkGateReturnFocus = null;
    }

    function ensureLinkGateModal() {
      if (linkGateOverlay) return linkGateOverlay;
      const existing = document.getElementById('nagi-link-gate-modal');
      if (existing) {
        linkGateOverlay = existing;
        return linkGateOverlay;
      }
      const overlay = document.createElement('div');
      overlay.id = 'nagi-link-gate-modal';
      overlay.className = 'nagi-link-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'nagi-link-gate-quote');
      overlay.innerHTML =
        '<div class="nagi-link-modal">' +
          '<div class="nagi-link-ribbon" aria-hidden="true"></div>' +
          '<div class="nagi-link-head">' +
            `<span class="nagi-link-badge" aria-hidden="true">${svg('link', 'xs')}</span>` +
            '<span class="nagi-link-eyebrow"></span>' +
            `<button type="button" class="nagi-link-close">${svg('close', 'xs')}</button>` +
          '</div>' +
          '<blockquote class="nagi-link-quote" id="nagi-link-gate-quote">' +
            '<span class="nagi-link-qmark" aria-hidden="true">“</span>' +
            '<p class="nagi-link-lines">' +
              '<em><span class="nagi-link-clause">人们都说天堂里都是天使，</span><span class="nagi-link-clause">但路西法告诉我，</span><span class="nagi-link-clause">天堂里也有恶魔；</span></em>' +
              '<em><span class="nagi-link-clause">人们都说地狱里都是恶魔，</span><span class="nagi-link-clause">但地藏王告诉我，</span><span class="nagi-link-clause">地狱里也有天使。</span></em>' +
            '</p>' +
            '<span class="nagi-link-divider" aria-hidden="true"></span>' +
            '<p class="nagi-link-summary">' +
              '<em><span class="nagi-link-clause">决定善恶的从来不是贴在身上的标签，</span><span class="nagi-link-clause">而是藏在皮囊下的人心。</span></em>' +
            '</p>' +
          '</blockquote>' +
          '<div class="nagi-link-dest">' +
            `<span class="nagi-link-dest-pill">${svg('externalLink', 'xs')}<span>mtf.wiki/zh-cn</span></span>` +
          '</div>' +
          '<div class="nagi-link-actions">' +
            '<button type="button" class="nagi-link-btn nagi-link-cancel"></button>' +
            `<a class="nagi-link-btn nagi-link-go" href="${EXTERNAL_LINK_URL}" target="_blank" rel="noopener noreferrer">` +
              '<span class="nagi-link-go-label"></span>' +
              svg('externalLink', 'xs') +
            '</a>' +
          '</div>' +
        '</div>';

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeLinkGate(true);
      });
      overlay.querySelector('.nagi-link-close')?.addEventListener('click', () => closeLinkGate(true));
      overlay.querySelector('.nagi-link-cancel')?.addEventListener('click', () => closeLinkGate(true));
      overlay.querySelector('.nagi-link-go')?.addEventListener('click', () => {
        setTimeout(() => closeLinkGate(false), 120);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && linkGateOverlay && linkGateOverlay.classList.contains('is-open')) {
          e.preventDefault();
          e.stopPropagation();
          closeLinkGate(true);
        }
      });

      document.body.appendChild(overlay);
      linkGateOverlay = overlay;
      syncLinkGateText();
      return linkGateOverlay;
    }

    function openLinkGate(triggerEl, viaKeyboard) {
      closeHoverSidebarImmediate();
      dismissMobileKeyboard();
      if (appBody?.classList.contains('mobile-sidebar-open')) {
        document.getElementById('mobile-overlay')?.click();
      }
      linkGateReturnFocus = triggerEl || document.activeElement;
      const overlay = ensureLinkGateModal();
      syncLinkGateText();
      if (linkGateCloseTimer) { clearTimeout(linkGateCloseTimer); linkGateCloseTimer = null; }
      overlay.style.display = 'flex';
      void overlay.offsetWidth;
      overlay.classList.add('is-open');
      syncRailState();
      if (viaKeyboard) {
        const goEl = overlay.querySelector('.nagi-link-go');
        if (goEl) {
          requestAnimationFrame(() => {
            try { goEl.focus({ preventScroll: true }); } catch { /* ignore */ }
          });
        }
      }
    }

    const railBtns = {};
    const settingsModal = document.getElementById('settings-modal');
    if (serverBar && !serverBar.querySelector('.nagi-rail-top')) {
      const topCluster = document.createElement('div');
      topCluster.className = 'nagi-rail-top';
      const settingsDef = { key: 'settings', icon: 'settings', zh: '设置', en: 'Settings' };
      const settingsBtn = document.createElement('button');
      settingsBtn.type = 'button';
      settingsBtn.className = 'nagi-rail-btn';
      settingsBtn.dataset.nagiRail = settingsDef.key;
      settingsBtn.innerHTML = svg(settingsDef.icon);
      settingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeHoverSidebarImmediate();
        (document.getElementById('open-settings-btn') || document.getElementById('mobile-settings-btn'))?.click();
      });
      railBtns.settings = { el: settingsBtn, def: settingsDef };
      topCluster.appendChild(settingsBtn);

      const linkDef = { key: 'extLink', icon: 'link', zh: 'Link · MtF.wiki', en: 'Link · MtF.wiki' };
      const linkBtn = document.createElement('button');
      linkBtn.type = 'button';
      linkBtn.className = 'nagi-rail-btn';
      linkBtn.dataset.nagiRail = linkDef.key;
      linkBtn.innerHTML = svg(linkDef.icon);
      linkBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLinkGate(linkBtn, e.detail === 0);
      });
      railBtns.extLink = { el: linkBtn, def: linkDef };
      topCluster.appendChild(linkBtn);

      serverBar.insertBefore(topCluster, serverBar.firstChild);
    }
    if (serverBar && !serverBar.querySelector('.nagi-rail-bottom')) {
      const cluster = document.createElement('div');
      cluster.className = 'nagi-rail-bottom';

      const defs = [
        { key: 'snow', icon: 'snowflake', zh: '冬日飘雪', en: 'Winter Snow' },
        { key: 'members', icon: 'users', zh: '成员与语音面板', en: 'Members & Voice' },
        { key: 'frameStudio', icon: 'frame', zh: '头像框生成器', en: 'Avatar Frame Studio' },
      ];

      defs.forEach(def => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nagi-rail-btn';
        btn.dataset.nagiRail = def.key;
        btn.innerHTML = svg(def.icon);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (def.key === 'snow') {
            toggleWinterSnow();
          } else if (def.key === 'members') {
            if (window.innerWidth <= 900) {
              closeHoverSidebarImmediate();
              document.getElementById('mobile-users-btn')?.click();
            } else {
              document.getElementById('sidebar-toggle-btn')?.click();
            }
          } else if (def.key === 'frameStudio') {
            launchFrameStudio();
          }
        });
        railBtns[def.key] = { el: btn, def };
        cluster.appendChild(btn);
      });

      serverBar.appendChild(cluster);
    }

    // 1b. Inline close (×) button on bottom server monitor footer (#status-bar)
    const statusBarEl = document.getElementById('status-bar');
    let statusBarCloseBtn = document.getElementById('nagi-status-bar-close');
    if (statusBarEl && !statusBarCloseBtn) {
      const div = document.createElement('div');
      div.className = 'divider nagi-status-close-divider';
      statusBarCloseBtn = document.createElement('button');
      statusBarCloseBtn.type = 'button';
      statusBarCloseBtn.id = 'nagi-status-bar-close';
      statusBarCloseBtn.className = 'nagi-status-bar-close';
      statusBarCloseBtn.innerHTML = svg('close', 'xs');
      statusBarCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const onlineOverlay = document.getElementById('online-overlay');
        if (onlineOverlay && onlineOverlay.style.display !== 'none') {
          onlineOverlay.style.display = 'none';
        }
        const chk = document.getElementById('show-status-bar');
        if (chk) {
          chk.checked = false;
          chk.dispatchEvent(new Event('change'));
        } else {
          document.documentElement.setAttribute('data-hide-statusbar', '1');
          statusBarEl.style.removeProperty('display');
          try { localStorage.setItem('haven_show_statusbar', 'false'); } catch { /* ignore */ }
        }
      });
      statusBarEl.append(div, statusBarCloseBtn);
    }

    function syncStatusBarCloseLabel() {
      if (!statusBarCloseBtn) return;
      const label = isZh() ? '关闭状态监控' : 'Close status bar';
      statusBarCloseBtn.title = label;
      statusBarCloseBtn.setAttribute('aria-label', label);
    }

    // 1c. Mobile Safari & cross-browser visualViewport app-shell controller
    // Keeps #app, drawers, and modals pinned strictly inside the visible viewport
    // (above iOS Safari's keyboard + AutoFill accessory bar) and prevents stuck
    // shrunk viewports or residual offsetTop after keyboard dismissal.
    const vvBaselineByOrient = { portrait: 0, landscape: 0 };
    let vvBurstTimers = [];
    let vvWasKbOpen = false;
    let vvLastAppliedH = 0;
    let pwaProbeKey = '';

    function isTextInputEl(el) {
      if (!el || el.nodeType !== 1) return false;
      if (el.isContentEditable) return true;
      const tag = el.tagName;
      if (tag === 'TEXTAREA') return !el.disabled && !el.readOnly;
      if (tag === 'INPUT') {
        if (el.disabled || el.readOnly) return false;
        const type = (el.type || 'text').toLowerCase();
        return !['checkbox', 'radio', 'button', 'submit', 'reset', 'file', 'range', 'color', 'hidden', 'image'].includes(type);
      }
      return false;
    }

    function clearVvBurstTimers() {
      if (!vvBurstTimers.length) return;
      vvBurstTimers.forEach((id) => clearTimeout(id));
      vvBurstTimers = [];
    }

    function probePwaShellMetrics(isStandalonePwa, isMobile, isAuthDoc, forceProbe) {
      const rootEl = document.documentElement;
      if (!isStandalonePwa || !isMobile || isAuthDoc) {
        pwaProbeKey = '';
        rootEl.style.removeProperty('--nagi-pwa-safe-top');
        rootEl.style.removeProperty('--nagi-pwa-blur-pad');
        rootEl.style.removeProperty('--nagi-pwa-bottom-pad');
        return;
      }
      const probeKey = `${window.innerWidth}x${window.innerHeight}`;
      if (!forceProbe && pwaProbeKey === probeKey) return;
      pwaProbeKey = probeKey;
      let measuredTop = 0;
      let fixedH = 0;
      if (document.body) {
        const probe = document.createElement('div');
        probe.style.cssText = 'position:fixed;top:0;left:0;width:1px;pointer-events:none;visibility:hidden;height:constant(safe-area-inset-top);height:env(safe-area-inset-top,0px);';
        document.body.appendChild(probe);
        measuredTop = Math.round(probe.getBoundingClientRect().height || 0);
        probe.style.cssText = 'position:fixed;top:0;bottom:0;left:0;width:1px;pointer-events:none;visibility:hidden;';
        fixedH = Math.round(probe.getBoundingClientRect().height || 0);
        probe.remove();
      }
      rootEl.style.setProperty('--nagi-pwa-safe-top', `${measuredTop}px`);
      if (measuredTop > 0) {
        // Legacy black-translucent PWA on iOS 26 applies a ~60pt system top blur veil
        // and clips the WebView ~47pt above the physical screen bottom (OS bottom reserve).
        // Never expand fixed height past 100% (iOS clips overflow); instead keep 100%
        // height and tighten bottom padding so composer + sidebar footer sit flush & unclipped.
        rootEl.style.setProperty('--nagi-pwa-blur-pad', `${measuredTop >= 54 ? 12 : 16}px`);
        const isLandscape = window.innerWidth > window.innerHeight;
        const sw = window.screen?.width || 0;
        const sh = window.screen?.height || 0;
        const screenH = Math.round(isLandscape ? Math.min(sw, sh) : Math.max(sw, sh));
        const winH = Math.round(window.innerHeight);
        const refH = Math.min(winH || screenH, fixedH || screenH);
        const deficit = screenH - refH;
        if (screenH > 0 && deficit >= 20 && deficit <= measuredTop + 24) {
          rootEl.style.setProperty('--nagi-pwa-bottom-pad', '0.375rem');
        } else {
          rootEl.style.removeProperty('--nagi-pwa-bottom-pad');
        }
      } else {
        // Under apple-mobile-web-app-status-bar-style="default", iOS starts the webview
        // cleanly below the status bar: zero blur veil, zero extra safe-top.
        rootEl.style.setProperty('--nagi-pwa-blur-pad', '0px');
        rootEl.style.removeProperty('--nagi-pwa-bottom-pad');
      }
    }

    function syncMobileKeyboardState(opts) {
      const vv = window.visualViewport;
      const rootEl = document.documentElement;
      const isAuthDoc = rootEl.classList.contains('auth-root') || document.body.classList.contains('auth-page');
      const isMobile = window.innerWidth <= 768;
      const isStandalonePwa = !!(
        window.navigator.standalone
        || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
      );
      rootEl.classList.toggle('nagi-pwa-standalone', isStandalonePwa);
      probePwaShellMetrics(isStandalonePwa, isMobile, isAuthDoc, !!(opts && opts.forceProbe));

      if (!isMobile || !vv || isAuthDoc) {
        rootEl.classList.remove('nagi-vv-managed');
        rootEl.style.removeProperty('--nagi-vv-height');
        rootEl.style.removeProperty('--nagi-vv-top');
        document.body.classList.remove('nagi-kb-open', 'nagi-kb-tight');
        vvWasKbOpen = false;
        vvLastAppliedH = 0;
        return;
      }

      const vvH = Math.max(200, Math.round(vv.height));
      const vvTop = Math.max(0, Math.round(vv.offsetTop || 0));
      const winH = Math.round(window.innerHeight);
      const orient = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
      const activeEl = document.activeElement;
      const inputFocused = isTextInputEl(activeEl);

      if (!inputFocused) {
        const candidateBase = Math.max(winH, vvH);
        if (!vvBaselineByOrient[orient] || candidateBase >= vvBaselineByOrient[orient] - 4) {
          vvBaselineByOrient[orient] = candidateBase;
        }
      } else if (!vvBaselineByOrient[orient] || vvH > vvBaselineByOrient[orient]) {
        vvBaselineByOrient[orient] = Math.max(winH, vvH);
      }

      const baselineH = vvBaselineByOrient[orient] || Math.max(winH, vvH);
      const deltaFromWin = winH - vvH;
      const deltaFromBase = baselineH - vvH;
      // Threshold > 110px avoids false triggers from Dynamic Island / status bar /
      // iOS standalone PWA safe-area deltas (47-62px) while catching every soft keyboard.
      const kbOpen = (deltaFromWin > 110) || (inputFocused && deltaFromBase > 110);
      const kbTight = kbOpen && vvH < 480;

      rootEl.classList.add('nagi-vv-managed');
      if (kbOpen) {
        rootEl.style.setProperty('--nagi-vv-height', `${vvH}px`);
        rootEl.style.setProperty('--nagi-vv-top', `${vvTop}px`);
      } else {
        rootEl.style.removeProperty('--nagi-vv-height');
        rootEl.style.removeProperty('--nagi-vv-top');
      }

      document.body.classList.toggle('nagi-kb-open', kbOpen);
      document.body.classList.toggle('nagi-kb-tight', kbTight);
      if (!kbOpen && !inputFocused) {
        document.body.classList.remove('ios-keyboard-open');
      }

      const heightChanged = vvH !== vvLastAppliedH;
      vvLastAppliedH = vvH;

      if (kbOpen && (!vvWasKbOpen || heightChanged) && activeEl && (activeEl.id === 'message-input' || activeEl.closest?.('#message-input-area'))) {
        const msgList = document.getElementById('messages');
        if (msgList) {
          const nearBottom = (msgList.scrollHeight - msgList.scrollTop - msgList.clientHeight) < 260;
          if (!vvWasKbOpen || nearBottom) {
            requestAnimationFrame(() => {
              msgList.scrollTop = msgList.scrollHeight;
            });
          }
        }
      }

      if ((kbOpen || (opts && opts.resetScrollIfIdle && !inputFocused)) && (window.scrollY > 0 || document.documentElement.scrollTop > 0)) {
        try { window.scrollTo(0, 0); } catch { /* ignore */ }
      }
      vvWasKbOpen = kbOpen;
    }

    function scheduleMobileVvBurst(delays, resetScrollIfIdle) {
      clearVvBurstTimers();
      delays.forEach((ms) => {
        if (ms <= 0) {
          syncMobileKeyboardState({ resetScrollIfIdle });
        } else {
          vvBurstTimers.push(setTimeout(() => syncMobileKeyboardState({ resetScrollIfIdle }), ms));
        }
      });
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => syncMobileKeyboardState());
      window.visualViewport.addEventListener('scroll', () => syncMobileKeyboardState());
    }
    window.addEventListener('resize', () => {
      syncMetaThemeColor();
      syncMobileKeyboardState({ forceProbe: true });
      scheduleMobileVvBurst([90, 240], true);
    });
    window.addEventListener('orientationchange', () => {
      vvBaselineByOrient.portrait = 0;
      vvBaselineByOrient.landscape = 0;
      syncMobileKeyboardState({ forceProbe: true });
      scheduleMobileVvBurst([0, 120, 320, 620], true);
    });
    window.addEventListener('pageshow', () => {
      syncMobileKeyboardState({ forceProbe: true });
      scheduleMobileVvBurst([0, 120, 360], true);
    });
    // Defeat WebKit Bug #265578 (delayed visualViewport resize when Safari's bottom bar
    // collapses + AutoFill bar animates in) by sampling across the keyboard animation.
    document.addEventListener('focusin', (e) => {
      if (window.innerWidth <= 768 && isTextInputEl(e.target)) {
        scheduleMobileVvBurst([0, 50, 120, 240, 420, 680, 960], false);
      }
    }, true);
    document.addEventListener('focusout', (e) => {
      if (window.innerWidth <= 768 && isTextInputEl(e.target)) {
        scheduleMobileVvBurst([40, 140, 300, 540], true);
      }
    }, true);
    // Dismiss mobile keyboard before opening side drawers so they open at full viewport height
    ['mobile-menu-btn', 'mobile-users-btn'].forEach((btnId) => {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.addEventListener('pointerdown', () => {
          if (window.innerWidth <= 768 && isTextInputEl(document.activeElement)) {
            document.activeElement.blur();
            scheduleMobileVvBurst([60, 200, 420], true);
          }
        }, true);
      }
    });
    syncMobileKeyboardState({ forceProbe: true });
    requestAnimationFrame(() => syncMobileKeyboardState({ forceProbe: true }));
    setTimeout(() => syncMobileKeyboardState({ forceProbe: true }), 250);

    function syncRailState() {
      const rightCollapsed = !!rightSidebar?.classList.contains('collapsed');
      if (appBody) {
        appBody.classList.toggle('nagi-right-collapsed', rightCollapsed);
      }

      Object.values(railBtns).forEach(({ el, def }) => {
        const label = isZh() ? def.zh : def.en;
        el.title = label;
        el.setAttribute('aria-label', label);
      });
      if (railBtns.members) {
        const membersOpen = window.innerWidth <= 900
          ? !!appBody?.classList.contains('mobile-right-open')
          : !rightCollapsed;
        railBtns.members.el.classList.toggle('active', membersOpen);
        railBtns.members.el.setAttribute('aria-pressed', String(membersOpen));
      }
      if (railBtns.settings && settingsModal) {
        const sOpen = isElVisible(settingsModal);
        railBtns.settings.el.classList.toggle('active', sOpen);
        railBtns.settings.el.setAttribute('aria-pressed', String(sOpen));
      }
      if (railBtns.frameStudio) {
        const fsModal = document.getElementById('nagi-frame-studio-modal');
        const fsOpen = !!fsModal && isElVisible(fsModal);
        railBtns.frameStudio.el.classList.toggle('active', fsOpen);
        railBtns.frameStudio.el.setAttribute('aria-pressed', String(fsOpen));
      }
      if (railBtns.extLink) {
        const lOpen = !!linkGateOverlay && linkGateOverlay.classList.contains('is-open');
        railBtns.extLink.el.classList.toggle('active', lOpen);
        railBtns.extLink.el.setAttribute('aria-pressed', String(lOpen));
      }
      if (mobileLinkBtn) {
        const lLabel = 'Link · MtF.wiki';
        mobileLinkBtn.title = lLabel;
        mobileLinkBtn.setAttribute('aria-label', lLabel);
      }
      syncLinkGateText();
      syncWinterSnowButton();
      syncFrameStudioTriggerLabel();
      syncStatusBarCloseLabel();
      syncHoverDrawerState();
    }

    if (settingsModal) {
      new MutationObserver(() => {
        syncRailState();
        if (isElVisible(settingsModal)) {
          setTimeout(() => syncMobileSettingsNav(false), 30);
        }
      }).observe(settingsModal, {
        attributes: true, attributeFilter: ['style', 'class'],
      });
    }

    // 1d. Mobile Settings ergonomics: category 2-col overview toggle + centered pill strip + bottom Prev/Next page flipper
    const settingsNavEl = document.getElementById('settings-nav');
    const settingsTabBarEl = document.getElementById('settings-tab-bar');
    let spAllBtn = null;

    function updateSpAllBtnLabel() {
      if (!spAllBtn || !settingsNavEl) return;
      const expanded = settingsNavEl.classList.contains('nagi-sp-expanded');
      const label = expanded ? (isZh() ? '收起' : 'Done') : (isZh() ? '分类' : 'All');
      spAllBtn.innerHTML = `${svg(expanded ? 'close' : 'grid', 'xs')}<span>${label}</span>`;
      spAllBtn.setAttribute('aria-expanded', String(expanded));
      spAllBtn.title = isZh() ? (expanded ? '收起分类总览' : '展开全部分类') : (expanded ? 'Collapse categories' : 'All categories');
    }

    function ensureMobileSettingsControls() {
      if (!settingsNavEl || !settingsModal) return;
      const searchWrap = settingsNavEl.querySelector('.settings-search-wrap');
      if (searchWrap && !searchWrap.querySelector('.nagi-sp-all-btn')) {
        spAllBtn = document.createElement('button');
        spAllBtn.type = 'button';
        spAllBtn.className = 'nagi-sp-all-btn';
        spAllBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          settingsNavEl.classList.toggle('nagi-sp-expanded');
          updateSpAllBtnLabel();
        });
        searchWrap.appendChild(spAllBtn);
        updateSpAllBtnLabel();
      } else if (!spAllBtn) {
        spAllBtn = settingsNavEl.querySelector('.nagi-sp-all-btn');
      }

      [
        { side: 'user', bodyId: 'settings-body-user', navSel: '.settings-nav-user' },
        { side: 'admin', bodyId: 'settings-body-admin', navSel: '.settings-nav-admin-group' },
      ].forEach(({ side, bodyId, navSel }) => {
        const body = document.getElementById(bodyId);
        if (!body || body.querySelector('.nagi-sp-pager')) return;
        const pager = document.createElement('div');
        pager.className = 'nagi-sp-pager';
        pager.dataset.nagiSpSide = side;
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'nagi-sp-page-btn is-prev';
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'nagi-sp-page-btn is-next';
        prevBtn.addEventListener('click', () => {
          const targetId = prevBtn.dataset.targetSp;
          const cat = targetId && settingsNavEl.querySelector(`${navSel} .sp-cat[data-sp="${CSS.escape(targetId)}"]`);
          cat?.click();
        });
        nextBtn.addEventListener('click', () => {
          const targetId = nextBtn.dataset.targetSp;
          const cat = targetId && settingsNavEl.querySelector(`${navSel} .sp-cat[data-sp="${CSS.escape(targetId)}"]`);
          cat?.click();
        });
        pager.append(prevBtn, nextBtn);
        body.appendChild(pager);
      });
    }

    function catDisplayName(catEl) {
      if (!catEl) return '';
      const spans = catEl.querySelectorAll('span');
      const textSpan = spans.length > 1 ? spans[spans.length - 1] : catEl;
      return (textSpan.textContent || '').trim();
    }

    function syncMobileSettingsNav(centerActive) {
      ensureMobileSettingsControls();
      updateSpAllBtnLabel();
      if (!settingsNavEl) return;

      [
        { side: 'user', bodyId: 'settings-body-user', navSel: '.settings-nav-user' },
        { side: 'admin', bodyId: 'settings-body-admin', navSel: '.settings-nav-admin-group' },
      ].forEach(({ bodyId, navSel }) => {
        const body = document.getElementById(bodyId);
        const list = settingsNavEl.querySelector(`${navSel} .sp-list`);
        const pager = body?.querySelector('.nagi-sp-pager');
        if (!list) return;

        const cats = [...list.querySelectorAll('.sp-cat')].filter(c => c.style.display !== 'none');
        const idx = cats.findIndex(c => c.classList.contains('active'));

        if (centerActive && idx >= 0 && window.innerWidth <= 768 && !settingsNavEl.classList.contains('nagi-sp-expanded')) {
          try {
            cats[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          } catch {
            cats[idx].scrollIntoView({ block: 'nearest', inline: 'center' });
          }
        }

        if (!pager) return;
        const prevBtn = pager.querySelector('.is-prev');
        const nextBtn = pager.querySelector('.is-next');
        const prevCat = idx > 0 ? cats[idx - 1] : null;
        const nextCat = idx >= 0 && idx < cats.length - 1 ? cats[idx + 1] : null;
        if (prevBtn) {
          if (prevCat) {
            prevBtn.hidden = false;
            prevBtn.dataset.targetSp = prevCat.dataset.sp || '';
            prevBtn.innerHTML = `${svg('chevronLeft', 'xs')}<span></span>`;
            prevBtn.lastElementChild.textContent = catDisplayName(prevCat);
          } else {
            prevBtn.hidden = true;
            prevBtn.dataset.targetSp = '';
          }
        }
        if (nextBtn) {
          if (nextCat) {
            nextBtn.hidden = false;
            nextBtn.dataset.targetSp = nextCat.dataset.sp || '';
            nextBtn.innerHTML = `<span></span>${svg('chevronRight', 'xs')}`;
            nextBtn.firstElementChild.textContent = catDisplayName(nextCat);
          } else {
            nextBtn.hidden = true;
            nextBtn.dataset.targetSp = '';
          }
        }
      });
    }

    if (settingsNavEl) {
      settingsNavEl.addEventListener('click', (e) => {
        if (!e.target.closest('.sp-cat')) return;
        if (settingsNavEl.classList.contains('nagi-sp-expanded')) {
          settingsNavEl.classList.remove('nagi-sp-expanded');
        }
        requestAnimationFrame(() => syncMobileSettingsNav(true));
      });
      new MutationObserver(() => {
        ensureMobileSettingsControls();
      }).observe(settingsNavEl, { childList: true });
    }
    if (settingsTabBarEl) {
      settingsTabBarEl.addEventListener('click', () => {
        settingsNavEl?.classList.remove('nagi-sp-expanded');
        setTimeout(() => syncMobileSettingsNav(true), 30);
      });
    }

    if (rightSidebar) {
      new MutationObserver(syncRailState).observe(rightSidebar, {
        attributes: true, attributeFilter: ['class'],
      });
    }
    function isTouchMobileViewport() {
      return window.innerWidth <= 768
        || (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
    }

    function dismissMobileKeyboard(exceptEl) {
      if (!isTouchMobileViewport()) return;
      const ae = document.activeElement;
      if (!ae || ae === exceptEl || ae === document.body || ae === document.documentElement) return;
      const tag = ae.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || ae.isContentEditable) {
        try { ae.blur(); } catch { /* ignore */ }
      }
    }

    function runWithoutFocus(el, fn) {
      if (!el || typeof fn !== 'function') return fn ? fn() : undefined;
      const hadOwn = Object.prototype.hasOwnProperty.call(el, 'focus');
      const prevFocus = hadOwn ? el.focus : undefined;
      el.focus = () => {};
      try {
        return fn();
      } finally {
        if (hadOwn) el.focus = prevFocus;
        else delete el.focus;
      }
    }

    function positionStatusPicker(picker) {
      if (!picker || picker.style.display === 'none' || !picker.style.display) return;
      if (picker.parentElement !== document.body) {
        document.body.appendChild(picker);
      }
      const anchor = document.querySelector('.user-bar')
        || document.getElementById('user-status-btn')
        || document.getElementById('user-bar-status-text');
      const vw = window.innerWidth || document.documentElement.clientWidth || 375;
      const vh = window.visualViewport ? window.visualViewport.height : (window.innerHeight || 667);
      const isNarrow = vw <= 768;

      picker.style.position = 'fixed';
      picker.style.zIndex = '100040';
      picker.style.bottom = 'auto';
      picker.style.right = 'auto';

      let targetLeft = 12;
      let targetWidth = Math.min(vw - 24, 260);
      let top = 72;

      if (anchor) {
        const rect = anchor.getBoundingClientRect();
        if (isNarrow) {
          targetWidth = Math.min(vw - 24, Math.max(248, Math.round(rect.width)));
          targetLeft = Math.max(12, Math.min(Math.round(rect.left), vw - targetWidth - 12));
        } else {
          targetWidth = Math.max(232, Math.min(272, Math.round(rect.width)));
          targetLeft = Math.max(12, Math.min(Math.round(rect.left), vw - targetWidth - 12));
        }
        picker.style.width = targetWidth + 'px';
        picker.style.left = targetLeft + 'px';
        const ph = Math.min(picker.offsetHeight || 280, vh - 24);
        // Prefer placing cleanly below .user-bar; flip above only if there is more room above
        const belowTop = Math.round(rect.bottom + 8);
        const spaceBelow = vh - belowTop - 12;
        const spaceAbove = rect.top - 16;
        if (spaceBelow >= Math.min(ph, 210) || spaceBelow >= spaceAbove) {
          top = Math.max(12, Math.min(belowTop, vh - Math.min(ph, vh - 24) - 12));
        } else {
          top = Math.max(12, Math.round(rect.top - ph - 8));
        }
      } else {
        picker.style.width = targetWidth + 'px';
        picker.style.left = targetLeft + 'px';
      }

      picker.style.top = top + 'px';
      picker.style.maxHeight = Math.max(180, Math.round(vh - top - 16)) + 'px';
      picker.style.overflowY = 'auto';
    }

    let statusPickerObserved = false;
    function observeStatusPicker(picker) {
      if (!picker || statusPickerObserved) return;
      statusPickerObserved = true;
      new MutationObserver(() => {
        if (picker.style.display === 'none' && isHoverDrawerActive() && !pointerOverRail && !pointerOverSidebar && !isSidebarLocked()) {
          scheduleCloseHoverSidebar(240);
        }
      }).observe(picker, { attributes: true, attributeFilter: ['style'] });
    }

    if (appBody) {
      let lastMobileRightOpen = appBody.classList.contains('mobile-right-open');
      let lastMobileSidebarOpen = appBody.classList.contains('mobile-sidebar-open');
      new MutationObserver(() => {
        const curRight = appBody.classList.contains('mobile-right-open');
        if (curRight !== lastMobileRightOpen) {
          lastMobileRightOpen = curRight;
          syncRailState();
        }
        const curLeft = appBody.classList.contains('mobile-sidebar-open');
        if (curLeft !== lastMobileSidebarOpen) {
          lastMobileSidebarOpen = curLeft;
          if (!curLeft) {
            const sp = document.getElementById('status-picker');
            if (sp && sp.style.display !== 'none') sp.style.display = 'none';
          }
        }
      }).observe(appBody, {
        attributes: true, attributeFilter: ['class'],
      });
    }
    if (themePopup) {
      new MutationObserver(() => {
        syncRailState();
        if (isHoverDrawerActive() && themePopup.style.display === 'none' && !pointerOverRail && !pointerOverSidebar && !isSidebarLocked()) {
          scheduleCloseHoverSidebar(240);
        }
      }).observe(themePopup, {
        attributes: true, attributeFilter: ['style'],
      });
    }
    if (channelCtxMenu) {
      new MutationObserver(() => {
        if (isHoverDrawerActive() && channelCtxMenu.style.display === 'none' && !pointerOverRail && !pointerOverSidebar && !isSidebarLocked()) {
          scheduleCloseHoverSidebar(240);
        }
      }).observe(channelCtxMenu, {
        attributes: true, attributeFilter: ['style'],
      });
    }

    // 2. Reversible monochrome SVG icons for noisy emoji chrome buttons
    const ICON_SWAPS = [
      ['#rename-btn', 'pencil', 'xs'],
      ['#copy-code-btn', 'copy', 'sm'],
      ['#channel-code-settings-btn', 'settings', 'sm'],
      ['#search-toggle-btn', 'search', 'sm'],
      ['#pinned-toggle-btn', 'pin', 'sm'],
      ['#gallery-toggle-btn', 'image', 'sm'],
      ['#threads-toggle-btn', 'thread', 'sm'],
      ['#arrange-channels-btn', 'sort', 'xs'],
      ['#organize-channels-btn', 'list', 'xs'],
      ['#new-group-dm-btn', 'users', 'xs'],
      ['#dm-sort-btn', 'sort', 'xs'],
      ['#organize-dms-btn', 'list', 'xs'],
      ['#right-sidebar-voice .panel-title .title-emoji', 'volume', 'sm'],
      ['#right-sidebar-users .panel-title .title-emoji', 'users', 'sm'],
      ['#home-server .server-icon-text', 'leaf', ''],
      ['#add-server-btn .server-icon-text', 'plus', 'sm'],
      ['#manage-servers-btn .server-icon-text', 'settings', 'sm'],
      ['#sync-servers-btn .server-icon-text', 'refresh', 'sm'],
      ['#status-bar-toggle', 'barChart', 'xs'],
      ['#sidebar-members-btn', 'users', 'sm'],
      ['#mobile-settings-btn', 'settings', 'sm'],
    ];

    function syncChromeIcons() {
      const active = isNagiTheme();
      for (const [selector, iconName, size] of ICON_SWAPS) {
        const el = document.querySelector(selector);
        if (!el) continue;
        if (active) {
          if (el.dataset.nagiSwapped !== '1') {
            el.dataset.nagiOrigHtml = el.innerHTML;
            el.innerHTML = svg(iconName, size);
            el.dataset.nagiSwapped = '1';
          }
        } else if (el.dataset.nagiSwapped === '1') {
          el.innerHTML = el.dataset.nagiOrigHtml || '';
          delete el.dataset.nagiSwapped;
        }
      }
    }

    // 2b. Welcome screen custom title (reversible, resilient against i18n updates)
    const welcomeHeading = document.querySelector('#no-channel-msg .welcome-content h2');
    const WELCOME_TITLE_POND = '欢迎来到NAGI的小窝';
    let syncingWelcome = false;
    function syncWelcomeHeading() {
      if (!welcomeHeading || syncingWelcome) return;
      syncingWelcome = true;
      try {
        if (isNagiTheme()) {
          const cur = (welcomeHeading.textContent || '').trim();
          if (cur && cur !== WELCOME_TITLE_POND && !welcomeHeading.dataset.nagiOrig) {
            welcomeHeading.dataset.nagiOrig = cur;
          }
          if (welcomeHeading.textContent !== WELCOME_TITLE_POND) {
            welcomeHeading.textContent = WELCOME_TITLE_POND;
          }
        } else if (welcomeHeading.dataset.nagiOrig && welcomeHeading.textContent === WELCOME_TITLE_POND) {
          welcomeHeading.textContent = welcomeHeading.dataset.nagiOrig;
        }
      } finally {
        syncingWelcome = false;
      }
    }
    if (welcomeHeading) {
      new MutationObserver(() => {
        if (syncingWelcome) return;
        const cur = (welcomeHeading.textContent || '').trim();
        if (cur && cur !== WELCOME_TITLE_POND) {
          welcomeHeading.dataset.nagiOrig = cur;
        }
        syncWelcomeHeading();
      }).observe(welcomeHeading, { childList: true, characterData: true, subtree: true });
    }

    // 2c. Inline bare user status dot beside "设置状态" inside .user-names (reversible)
    const userBarEl = document.querySelector('.user-bar');
    let syncingStatusRow = false;
    function syncUserStatusRow() {
      if (!userBarEl || syncingStatusRow) return;
      const userNames = userBarEl.querySelector('.user-names');
      const statusBtn = document.getElementById('user-status-btn');
      const statusLine = document.getElementById('user-bar-status-text');
      if (!userNames || !statusBtn || !statusLine) return;
      syncingStatusRow = true;
      try {
        let row = userNames.querySelector('.nagi-status-row');
        if (isNagiTheme()) {
          if (!row) {
            row = document.createElement('div');
            row.className = 'nagi-status-row';
            userNames.appendChild(row);
          }
          if (statusBtn.parentNode !== row) row.appendChild(statusBtn);
          if (statusLine.parentNode !== row) row.appendChild(statusLine);
        } else if (row) {
          userNames.appendChild(statusLine);
          if (userNames.nextSibling) {
            userBarEl.insertBefore(statusBtn, userNames.nextSibling);
          } else {
            userBarEl.appendChild(statusBtn);
          }
          row.remove();
        }
      } finally {
        syncingStatusRow = false;
      }
    }
    if (userBarEl) {
      new MutationObserver(() => {
        if (!syncingStatusRow) syncUserStatusRow();
      }).observe(userBarEl, { childList: true });
    }

    // 3. Cozy sidebar footer badge + mobile snow toggle + 4 mini Pond theme dots
    let themePillNameEl = null;
    let themePillBtn = null;
    var mobileLinkBtn = null;
    let mobileSnowBtn = null;
    const miniDotEls = [];
    if (sidebarBottomBar && !sidebarBottomBar.querySelector('.nagi-sidebar-theme-pill')) {
      themePillBtn = document.createElement('button');
      themePillBtn.type = 'button';
      themePillBtn.className = 'nagi-sidebar-theme-pill';
      themePillBtn.innerHTML = `<span class="nagi-leaf-icon" aria-hidden="true">${svg('leaf', 'xs')}</span><span class="nagi-sidebar-theme-name"></span>`;
      themePillNameEl = themePillBtn.querySelector('.nagi-sidebar-theme-name');
      themePillBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('theme-popup-toggle')?.click();
        syncRailState();
      });
      sidebarBottomBar.insertBefore(themePillBtn, sidebarBottomBar.firstChild);

      mobileLinkBtn = document.createElement('button');
      mobileLinkBtn.type = 'button';
      mobileLinkBtn.className = 'sidebar-bottom-btn nagi-mobile-link-btn';
      mobileLinkBtn.id = 'nagi-mobile-link-btn';
      mobileLinkBtn.innerHTML = svg('link', 'sm');
      mobileLinkBtn.title = 'Link · MtF.wiki';
      mobileLinkBtn.setAttribute('aria-label', 'Link · MtF.wiki');
      mobileLinkBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLinkGate(mobileLinkBtn, e.detail === 0);
      });

      mobileSnowBtn = document.createElement('button');
      mobileSnowBtn.type = 'button';
      mobileSnowBtn.className = 'sidebar-bottom-btn nagi-mobile-snow-btn';
      mobileSnowBtn.id = 'nagi-mobile-snow-btn';
      mobileSnowBtn.innerHTML = svg('snowflake', 'sm');
      mobileSnowBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWinterSnow();
      });

      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'nagi-mini-dots';
      dotsWrap.setAttribute('role', 'group');
      NAGI_THEMES.forEach(id => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'nagi-mini-dot';
        dot.dataset.nagiTheme = id;
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          selectTheme(id);
        });
        dotsWrap.appendChild(dot);
        miniDotEls.push(dot);
      });

      const mobSettingsBtn = document.getElementById('mobile-settings-btn');
      if (mobSettingsBtn && mobSettingsBtn.parentNode === sidebarBottomBar) {
        mobSettingsBtn.insertAdjacentElement('afterend', mobileLinkBtn);
      }
      const muteBtn = document.getElementById('voice-mute-btn');
      if (muteBtn && muteBtn.parentNode === sidebarBottomBar) {
        if (!mobileLinkBtn.parentNode) sidebarBottomBar.insertBefore(mobileLinkBtn, muteBtn);
        sidebarBottomBar.insertBefore(mobileSnowBtn, muteBtn);
        sidebarBottomBar.insertBefore(dotsWrap, muteBtn);
      } else {
        if (!mobileLinkBtn.parentNode) sidebarBottomBar.appendChild(mobileLinkBtn);
        sidebarBottomBar.appendChild(mobileSnowBtn);
        sidebarBottomBar.appendChild(dotsWrap);
      }
    }

    // 3b. Keep Direct Messages pane visible by default (with friendly empty state)
    const dmPaneEl = document.getElementById('dm-pane');
    let syncingDmPane = false;
    function openMembersForDm() {
      if (window.innerWidth <= 900) {
        if (appBody?.classList.contains('mobile-sidebar-open')) {
          document.getElementById('mobile-overlay')?.click();
        }
        setTimeout(() => {
          document.getElementById('mobile-users-btn')?.click();
        }, 60);
      } else {
        closeHoverSidebarImmediate();
        if (rightSidebar?.classList.contains('collapsed')) {
          document.getElementById('sidebar-toggle-btn')?.click();
        }
        setTimeout(() => {
          const searchEl = document.getElementById('user-search-input');
          if (searchEl && isElVisible(searchEl)) {
            searchEl.focus();
          }
        }, 180);
      }
    }
    function syncDmPaneDefault() {
      if (syncingDmPane || !dmPaneEl || !dmListEl) return;
      if (document.body.classList.contains('is-guest')) return;
      if (!isNagiTheme()) {
        const stale = dmListEl.querySelector('.nagi-dm-empty');
        if (stale) stale.remove();
        return;
      }
      syncingDmPane = true;
      try {
        if (dmPaneEl.style.display === 'none') {
          dmPaneEl.style.display = '';
        }
        const hasRealDms = !!dmListEl.querySelector('.dm-item, .dm-category-header, .channel-item:not(.nagi-dm-empty)');
        let emptyEl = dmListEl.querySelector('.nagi-dm-empty');
        if (hasRealDms) {
          if (emptyEl) emptyEl.remove();
        } else {
          const zh = isZh();
          if (!emptyEl) {
            emptyEl = document.createElement('div');
            emptyEl.className = 'nagi-dm-empty';
            emptyEl.innerHTML =
              `<div class="nagi-dm-empty-head">${svg('chat', 'xs')}<span class="nagi-dm-empty-title"></span></div>` +
              `<span class="nagi-dm-empty-sub"></span>` +
              `<button type="button" class="nagi-dm-empty-cta"></button>`;
            emptyEl.querySelector('.nagi-dm-empty-cta')?.addEventListener('click', (e) => {
              e.stopPropagation();
              openMembersForDm();
            });
            dmListEl.appendChild(emptyEl);
          }
          const tEl = emptyEl.querySelector('.nagi-dm-empty-title');
          const sEl = emptyEl.querySelector('.nagi-dm-empty-sub');
          const cEl = emptyEl.querySelector('.nagi-dm-empty-cta');
          if (tEl) tEl.textContent = zh ? '暂无私信对话' : 'No direct messages yet';
          if (sEl) sEl.textContent = zh ? '点右侧成员气泡即可发起私聊' : 'Pick any member to start a private chat';
          if (cEl) cEl.textContent = zh ? '查看成员发起私信 →' : 'Browse members →';
        }
      } finally {
        syncingDmPane = false;
      }
    }
    if (dmPaneEl) {
      new MutationObserver(syncDmPaneDefault).observe(dmPaneEl, { attributes: true, attributeFilter: ['style', 'class'] });
    }
    if (dmListEl) {
      new MutationObserver(syncDmPaneDefault).observe(dmListEl, { childList: true });
    }

    // 3c. Winter Snow Seasonal Easter Egg (gentle snowfall + composer drift + left toggle)
    const SNOW_STORAGE_KEY = 'nagi_winter_snow';
    var winterSnowEnabled = true;
    try {
      const savedSnow = localStorage.getItem(SNOW_STORAGE_KEY);
      if (savedSnow === '0') winterSnowEnabled = false;
    } catch { /* ignore */ }

    const snowInputArea = document.getElementById('message-input-area') || document.querySelector('.message-input-area');
    let snowCanvas = null;
    let snowCtx = null;
    let snowDriftEl = null;
    let snowFrostEl = null;
    let snowRafId = 0;
    let snowLastFrame = 0;
    let snowWidth = 0;
    let snowHeight = 0;
    let snowDpr = 1;
    let snowFlakes = [];
    let snowPile = 0.58;
    let snowAppliedPile = -1;

    function snowPaletteForTheme(theme) {
      if (theme === 'nagi-night') return { a: '226,239,255', b: '184,214,248' };
      if (theme === 'nagi-cocoa') return { a: '146,178,218', b: '186,206,234' };
      if (theme === 'nagi-mint')  return { a: '108,176,222', b: '152,208,238' };
      return { a: '124,174,226', b: '164,202,238' };
    }

    function applySnowPile(val) {
      const clamped = Math.max(0.28, Math.min(1, val));
      snowPile = clamped;
      if (Math.abs(clamped - snowAppliedPile) < 0.015) return;
      snowAppliedPile = clamped;
      if (snowInputArea) {
        snowInputArea.style.setProperty('--nagi-snow-pile', clamped.toFixed(3));
      }
    }

    function ensureWinterSnowDom() {
      if (mainEl && !snowCanvas) {
        snowCanvas = mainEl.querySelector('.nagi-snow-canvas');
        if (!snowCanvas) {
          snowCanvas = document.createElement('canvas');
          snowCanvas.className = 'nagi-snow-canvas';
          snowCanvas.setAttribute('aria-hidden', 'true');
          mainEl.insertBefore(snowCanvas, mainEl.firstChild);
        }
        snowCtx = snowCanvas.getContext('2d');
      }
      if (snowInputArea && !snowDriftEl) {
        snowDriftEl = snowInputArea.querySelector('.nagi-snow-drift');
        if (!snowDriftEl) {
          snowDriftEl = document.createElement('div');
          snowDriftEl.className = 'nagi-snow-drift';
          snowDriftEl.setAttribute('aria-hidden', 'true');
          snowDriftEl.innerHTML =
            '<svg viewBox="0 0 800 18" preserveAspectRatio="none">' +
            '<defs>' +
            '<linearGradient id="nagiSnowGrad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="var(--nagi-snow-fill-1)"/>' +
            '<stop offset="100%" stop-color="var(--nagi-snow-fill-2)"/>' +
            '</linearGradient>' +
            '</defs>' +
            '<path fill="var(--nagi-snow-back)" d="M0,18 C22,12 48,8 84,10 C124,12 156,5 202,7 C248,9 282,13 330,9 C374,5 416,11 464,8 C512,5 552,12 602,9 C648,6 688,11 734,8 C764,6 786,10 800,18 Z"/>' +
            '<path fill="url(#nagiSnowGrad)" stroke="var(--nagi-snow-edge)" stroke-width="1.25" stroke-linejoin="round" vector-effect="non-scaling-stroke" d="M0,18 C16,13 36,11 62,12 C94,13 122,7 156,8 C192,9 220,14 258,11 C294,8 326,6 364,10 C402,14 438,11 478,8 C516,5 554,12 594,10 C634,8 666,12 706,9 C742,6 774,9 800,18 Z"/>' +
            '<path fill="none" stroke="var(--nagi-snow-glint)" stroke-width="1" stroke-linecap="round" vector-effect="non-scaling-stroke" d="M26,13.5 C52,11.5 90,13 132,9.2 M268,11.5 C304,8.5 332,7.8 362,10.5 M482,8.5 C516,6.3 546,10.8 584,10.8 M698,9.8 C734,7.4 762,8.8 784,13.2"/>' +
            '</svg>';
          snowInputArea.appendChild(snowDriftEl);
        }
      }
      if (snowInputArea && !snowFrostEl) {
        snowFrostEl = snowInputArea.querySelector('.nagi-snow-frost');
        if (!snowFrostEl) {
          snowFrostEl = document.createElement('div');
          snowFrostEl.className = 'nagi-snow-frost';
          snowFrostEl.setAttribute('aria-hidden', 'true');
          snowFrostEl.innerHTML =
            '<svg viewBox="0 0 180 60" preserveAspectRatio="xMaxYMin slice">' +
            '<defs>' +
            '<radialGradient id="nagiFrostGlow" cx="96%" cy="8%" r="86%">' +
            '<stop offset="0%" stop-color="var(--nagi-frost-mist)"/>' +
            '<stop offset="48%" stop-color="var(--nagi-frost-mist)" stop-opacity="0.45"/>' +
            '<stop offset="100%" stop-color="var(--nagi-frost-mist)" stop-opacity="0"/>' +
            '</radialGradient>' +
            '</defs>' +
            '<rect width="180" height="60" fill="url(#nagiFrostGlow)"/>' +
            '<g fill="none" stroke="var(--nagi-frost-line)" stroke-width="0.9" stroke-linecap="round">' +
            '<path d="M178,2 L144,28 M166,11 L164,3 M158,17 L170,19 M152,22 L150,14 M147,25 L155,27"/>' +
            '<path d="M177,12 L132,44 M163,22 L161,13 M153,29 L164,32 M145,35 L143,27 M138,40 L146,42"/>' +
            '<path d="M178,26 L146,56 M168,35 L166,26 M160,43 L170,45 M153,50 L151,42"/>' +
            '<path d="M162,2 L124,22 M149,9 L147,3 M139,14 L147,17 M131,18 L129,12"/>' +
            '<path d="M142,2 L112,14 M131,6 L129,2 M122,10 L128,13"/>' +
            '<path d="M120,2 L98,10 M110,6 L109,2"/>' +
            '</g>' +
            '<g fill="var(--nagi-frost-line)">' +
            '<circle cx="136" cy="28" r="1.1"/><circle cx="122" cy="18" r="0.95"/>' +
            '<circle cx="142" cy="48" r="1.05"/><circle cx="106" cy="12" r="0.85"/>' +
            '<circle cx="154" cy="39" r="0.95"/><circle cx="128" cy="37" r="0.85"/>' +
            '<circle cx="116" cy="28" r="0.8"/><circle cx="132" cy="52" r="0.8"/>' +
            '<circle cx="94" cy="8" r="0.75"/><circle cx="108" cy="21" r="0.75"/>' +
            '<circle cx="164" cy="52" r="0.9"/><circle cx="118" cy="43" r="0.7"/>' +
            '</g>' +
            '</svg>';
          snowInputArea.appendChild(snowFrostEl);
        }
      }
    }

    function makeSnowFlake(randomY) {
      const far = Math.random() < 0.58;
      return {
        x: Math.random() * Math.max(240, snowWidth),
        y: randomY ? Math.random() * Math.max(240, snowHeight) : -6 - Math.random() * 24,
        r: far ? (1.1 + Math.random() * 1.1) : (2.1 + Math.random() * 1.3),
        vy: far ? (15 + Math.random() * 14) : (26 + Math.random() * 18),
        vx: (Math.random() - 0.5) * 8,
        phase: Math.random() * Math.PI * 2,
        freq: 0.45 + Math.random() * 0.7,
        amp: far ? (5 + Math.random() * 6) : (9 + Math.random() * 9),
        alpha: far ? (0.24 + Math.random() * 0.28) : (0.44 + Math.random() * 0.30),
        alt: Math.random() < 0.45,
      };
    }

    function resizeSnowCanvas() {
      if (!mainEl || !snowCanvas || !snowCtx) return;
      const rect = mainEl.getBoundingClientRect();
      const w = Math.max(0, Math.round(rect.width));
      const h = Math.max(0, Math.round(rect.height));
      if (!w || !h) return;
      snowDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (w !== snowWidth || h !== snowHeight || snowCanvas.width !== Math.round(w * snowDpr)) {
        snowWidth = w;
        snowHeight = h;
        snowCanvas.width = Math.round(w * snowDpr);
        snowCanvas.height = Math.round(h * snowDpr);
        snowCtx.setTransform(snowDpr, 0, 0, snowDpr, 0, 0);
      }
      const targetCount = window.innerWidth <= 768
        ? Math.max(14, Math.min(22, Math.round(w / 24)))
        : Math.max(22, Math.min(38, Math.round(w / 32)));
      while (snowFlakes.length < targetCount) snowFlakes.push(makeSnowFlake(true));
      if (snowFlakes.length > targetCount) snowFlakes.length = targetCount;
    }

    function stopSnowLoop(clearCanvas) {
      if (snowRafId) {
        cancelAnimationFrame(snowRafId);
        snowRafId = 0;
      }
      if (clearCanvas && snowCtx && snowWidth && snowHeight) {
        snowCtx.clearRect(0, 0, snowWidth, snowHeight);
      }
    }

    function snowTick(ts) {
      snowRafId = 0;
      if (!winterSnowEnabled || !isNagiTheme() || document.hidden || prefersReducedMotion()) {
        stopSnowLoop(true);
        return;
      }
      snowRafId = requestAnimationFrame(snowTick);
      if (snowLastFrame && (ts - snowLastFrame) < 30) return;
      const dt = snowLastFrame ? Math.min(0.08, (ts - snowLastFrame) / 1000) : 0.032;
      snowLastFrame = ts;
      if (!snowCtx || !snowWidth || !snowHeight) return;

      const pal = snowPaletteForTheme(currentTheme());
      const composerH = snowInputArea ? Math.max(48, snowInputArea.offsetHeight) : 64;
      const floorY = Math.max(120, snowHeight - composerH + 6);
      const tSec = ts * 0.001;

      snowCtx.clearRect(0, 0, snowWidth, snowHeight);
      let landed = 0;
      for (let i = 0; i < snowFlakes.length; i++) {
        const f = snowFlakes[i];
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(tSec * f.freq + f.phase) * f.amp) * dt;
        if (f.x < -8) f.x = snowWidth + 6;
        else if (f.x > snowWidth + 8) f.x = -6;
        if (f.y >= floorY) {
          landed += 1;
          snowFlakes[i] = makeSnowFlake(false);
          continue;
        }
        const fadeNearBottom = f.y > floorY - 26 ? Math.max(0.15, (floorY - f.y) / 26) : 1;
        const rawAlpha = f.alpha * fadeNearBottom;
        const rgb = f.alt ? pal.b : pal.a;
        if (f.r >= 2.2) {
          snowCtx.fillStyle = `rgba(${rgb},${(rawAlpha * 0.28).toFixed(3)})`;
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r * 1.65, 0, Math.PI * 2);
          snowCtx.fill();
        }
        snowCtx.fillStyle = `rgba(${rgb},${rawAlpha.toFixed(3)})`;
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fill();
      }
      if (landed > 0 && snowPile < 1) {
        applySnowPile(snowPile + landed * 0.011);
      }
    }

    function syncWinterSnowButton() {
      const on = winterSnowEnabled;
      const zh = isZh();
      const label = on
        ? (zh ? '冬日飘雪：已开启（点击关闭）' : 'Winter Snow: On (click to hide)')
        : (zh ? '冬日飘雪：已关闭（点击开启）' : 'Winter Snow: Off (click to show)');
      const targets = [railBtns.snow?.el, mobileSnowBtn].filter(Boolean);
      targets.forEach(btn => {
        btn.classList.toggle('is-snow-on', on);
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
        btn.title = label;
        btn.setAttribute('aria-label', label);
      });
    }

    function syncWinterSnow() {
      const active = winterSnowEnabled && isNagiTheme();
      document.documentElement.classList.toggle('nagi-snow-active', active);
      syncWinterSnowButton();
      if (!active) {
        stopSnowLoop(true);
        return;
      }
      ensureWinterSnowDom();
      resizeSnowCanvas();
      applySnowPile(prefersReducedMotion() ? 0.85 : snowPile);
      if (!document.hidden && !prefersReducedMotion()) {
        if (!snowRafId) {
          snowLastFrame = 0;
          snowRafId = requestAnimationFrame(snowTick);
        }
      } else {
        stopSnowLoop(true);
      }
    }

    function toggleWinterSnow() {
      winterSnowEnabled = !winterSnowEnabled;
      try { localStorage.setItem(SNOW_STORAGE_KEY, winterSnowEnabled ? '1' : '0'); } catch { /* ignore */ }
      if (winterSnowEnabled) {
        snowPile = 0.58;
        snowAppliedPile = -1;
      }
      [railBtns.snow?.el, mobileSnowBtn].filter(Boolean).forEach(btn => {
        btn.classList.remove('is-spinning');
        void btn.offsetWidth;
        btn.classList.add('is-spinning');
        setTimeout(() => btn.classList.remove('is-spinning'), 500);
      });
      syncWinterSnow();
    }

    function triggerSnowPuff() {
      if (!winterSnowEnabled || !isNagiTheme() || prefersReducedMotion() || !snowDriftEl) return;
      const rect = snowDriftEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      applySnowPile(Math.max(0.38, snowPile - 0.14));
      for (let i = 0; i < 6; i++) {
        const dot = document.createElement('span');
        dot.className = 'nagi-snow-puff';
        const px = rect.left + rect.width * (0.14 + Math.random() * 0.72);
        const py = rect.top + rect.height * 0.4;
        dot.style.left = `${px}px`;
        dot.style.top = `${py}px`;
        dot.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 34)}px`);
        dot.style.setProperty('--dy', `${-10 - Math.round(Math.random() * 18)}px`);
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 720);
      }
    }

    if (mainEl && typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => {
        if (winterSnowEnabled && isNagiTheme()) resizeSnowCanvas();
      }).observe(mainEl);
    }

    document.addEventListener('visibilitychange', () => {
      if (!winterSnowEnabled || !isNagiTheme()) return;
      if (document.hidden) stopSnowLoop(false);
      else syncWinterSnow();
    });

    function syncSidebarFooter() {
      const active = currentTheme();
      if (themePillNameEl) {
        themePillNameEl.textContent = themeLabel(THEME_META[active] ? active : 'nagi-moss');
      }
      if (themePillBtn) {
        const hint = isZh() ? '打开主题面板' : 'Open theme picker';
        themePillBtn.title = hint;
        themePillBtn.setAttribute('aria-label', hint);
      }
      miniDotEls.forEach(dot => {
        const id = dot.dataset.nagiTheme;
        const label = themeLabel(id);
        dot.classList.toggle('active', id === active);
        dot.title = label;
        dot.setAttribute('aria-label', label);
        dot.setAttribute('aria-pressed', String(id === active));
      });
    }

    // 4. Right Bento Voice card: status pill + full-width Join/Leave pill CTA
    const voiceCard = document.getElementById('right-sidebar-voice');
    const voiceUsersEl = document.getElementById('voice-users');
    const voiceJoinBtn = document.getElementById('voice-join-btn');
    const voiceActiveInd = document.getElementById('voice-active-indicator');
    const voicePanel = document.getElementById('voice-panel');
    let voiceStatusEl = null;
    let voiceCtaBtn = null;

    if (voiceCard && voiceUsersEl) {
      const vHeader = voiceCard.querySelector('.voice-panel-header');
      if (vHeader && !vHeader.querySelector('.nagi-voice-status')) {
        voiceStatusEl = document.createElement('span');
        voiceStatusEl.className = 'nagi-voice-status';
        voiceStatusEl.id = 'nagi-voice-status';
        const actions = vHeader.querySelector('.voice-header-actions');
        vHeader.insertBefore(voiceStatusEl, actions || null);
      }
      const vPanelBody = voiceCard.querySelector('.panel');
      if (vPanelBody && !vPanelBody.querySelector('.nagi-voice-cta')) {
        voiceCtaBtn = document.createElement('button');
        voiceCtaBtn.type = 'button';
        voiceCtaBtn.className = 'nagi-voice-cta';
        voiceCtaBtn.id = 'nagi-voice-cta';
        voiceCtaBtn.addEventListener('click', () => {
          if (voiceCtaBtn.classList.contains('is-joined')) {
            document.getElementById('voice-leave-sidebar-btn')?.click();
          } else {
            document.getElementById('voice-join-btn')?.click();
          }
        });
        vPanelBody.insertBefore(voiceCtaBtn, voiceUsersEl);
      }
    }

    function syncVoiceCard() {
      if (!voiceUsersEl) return;
      const count = voiceUsersEl.querySelectorAll('.user-item, .voice-user-item').length;
      const inVoice = (!!voiceActiveInd && voiceActiveInd.style.display !== 'none')
        || (!!voicePanel && voicePanel.style.display !== 'none');
      const canJoin = !!voiceJoinBtn && voiceJoinBtn.style.display !== 'none';

      if (voiceStatusEl) {
        if (count > 0) {
          voiceStatusEl.textContent = isZh() ? `${count} 人在麦` : `${count} live`;
          voiceStatusEl.classList.add('is-live');
        } else {
          voiceStatusEl.textContent = isZh() ? '空闲' : 'Idle';
          voiceStatusEl.classList.remove('is-live');
        }
      }
      if (voiceCtaBtn) {
        if (inVoice) {
          voiceCtaBtn.classList.add('is-visible', 'is-joined');
          voiceCtaBtn.innerHTML = `${svg('phoneOff', 'sm')}<span>${isZh() ? '退出语音' : 'Leave Voice'}</span>`;
        } else if (canJoin) {
          voiceCtaBtn.classList.add('is-visible');
          voiceCtaBtn.classList.remove('is-joined');
          voiceCtaBtn.innerHTML = `${svg('mic', 'sm')}<span>${isZh() ? '加入语音' : 'Join Voice'}</span>`;
        } else {
          voiceCtaBtn.classList.remove('is-visible', 'is-joined');
        }
      }
    }

    if (voiceUsersEl) {
      new MutationObserver(() => {
        syncVoiceCard();
        scheduleVoiceIconSync();
      }).observe(voiceUsersEl, { childList: true, subtree: true });
    }
    [voiceJoinBtn, voiceActiveInd, voicePanel].forEach(el => {
      if (!el) return;
      new MutationObserver(() => {
        syncVoiceCard();
        syncVoiceDynamicIcons();
      }).observe(el, { attributes: true, attributeFilter: ['style'] });
    });

    // 4b. Reversible monochrome Pond SVGs for dynamic joined-voice chrome
    // (sidebar #voice-bar, mute/deafen pills, right #voice-panel, header pill & channel voice roster)
    const voiceBarEl = document.getElementById('voice-bar');
    let syncingVoiceIcons = false;
    let voiceIconRaf = 0;

    function swapVoiceIcon(el, iconName, size) {
      if (!el) return;
      if (isNagiTheme()) {
        const hasSvg = !!el.querySelector('svg.nagi-svg');
        if (hasSvg && el.dataset.nagiVoiceIcon === iconName) return;
        if (!hasSvg) {
          el.dataset.nagiOrigHtml = el.innerHTML;
        }
        el.innerHTML = svg(iconName, size || 'sm');
        el.dataset.nagiVoiceIcon = iconName;
      } else if (el.dataset.nagiVoiceIcon) {
        if (el.dataset.nagiOrigHtml !== undefined) {
          el.innerHTML = el.dataset.nagiOrigHtml;
        }
        delete el.dataset.nagiVoiceIcon;
        delete el.dataset.nagiOrigHtml;
      }
    }

    function syncVoiceDynamicIcons() {
      if (syncingVoiceIcons) return;
      syncingVoiceIcons = true;
      try {
        const active = isNagiTheme();
        const muteHdr = document.getElementById('voice-mute-btn-header');
        const muteSide = document.getElementById('voice-mute-btn');
        const deafHdr = document.getElementById('voice-deafen-btn-header');
        const deafSide = document.getElementById('voice-deafen-btn');
        const isMuted = !!(muteHdr?.classList.contains('muted') || muteSide?.classList.contains('muted'));
        const isDeafened = !!(deafHdr?.classList.contains('muted') || deafSide?.classList.contains('muted'));

        // Sidebar & header mute/deafen buttons
        [muteSide, muteHdr].forEach(btn => {
          if (btn) swapVoiceIcon(btn, btn.classList.contains('muted') ? 'micOff' : 'mic', 'xs');
        });
        [deafSide, deafHdr].forEach(btn => {
          if (btn) swapVoiceIcon(btn, btn.classList.contains('muted') ? 'headphonesOff' : 'headphones', 'xs');
        });

        // Persistent left-sidebar #voice-bar
        if (voiceBarEl) {
          voiceBarEl.classList.toggle('nagi-voice-muted', active && isMuted);
          voiceBarEl.classList.toggle('nagi-voice-deafened', active && isDeafened);
          const barIcon = voiceBarEl.querySelector('.voice-bar-icon');
          if (barIcon) {
            swapVoiceIcon(barIcon, isDeafened ? 'headphonesOff' : (isMuted ? 'micOff' : 'volume'), 'sm');
          }
        }

        // Header #voice-active-indicator pill
        if (voiceActiveInd) {
          voiceActiveInd.classList.toggle('nagi-voice-muted', active && isMuted);
          voiceActiveInd.classList.toggle('nagi-voice-deafened', active && isDeafened);
          const indIcon = voiceActiveInd.querySelector('.voice-indicator-icon');
          if (indIcon) {
            swapVoiceIcon(indIcon, isDeafened ? 'headphonesOff' : (isMuted ? 'micOff' : 'mic'), 'xs');
          }
        }

        // Right-sidebar #voice-panel control buttons
        const camBtn = document.getElementById('voice-cam-btn');
        const shareBtn = document.getElementById('screen-share-btn');
        const soundBtn = document.getElementById('voice-soundboard-btn');
        const listenBtn = document.getElementById('voice-listen-together-btn');
        const vSettingsBtn = document.getElementById('voice-settings-toggle');
        const leaveBtn = document.getElementById('voice-leave-sidebar-btn');
        if (camBtn) swapVoiceIcon(camBtn, 'camera', 'sm');
        if (shareBtn) swapVoiceIcon(shareBtn, shareBtn.classList.contains('sharing') ? 'stopSquare' : 'monitor', 'sm');
        if (soundBtn) swapVoiceIcon(soundBtn, 'music', 'sm');
        if (listenBtn) swapVoiceIcon(listenBtn, 'disc', 'sm');
        if (vSettingsBtn) swapVoiceIcon(vSettingsBtn, 'settings', 'sm');
        if (leaveBtn) swapVoiceIcon(leaveBtn, 'phoneOff', 'sm');

        // Right-sidebar #voice-users status badges
        if (voiceUsersEl) {
          voiceUsersEl.querySelectorAll('.voice-status-icon').forEach(el => {
            if (el.classList.contains('is-deafened')) swapVoiceIcon(el, 'headphonesOff', 'xs');
            else if (el.classList.contains('is-muted')) swapVoiceIcon(el, 'micOff', 'xs');
          });
        }

        // Left-sidebar channel voice indicators & voice sub-user rows
        [channelListEl, dmListEl].forEach(list => {
          if (!list) return;
          list.querySelectorAll('.channel-voice-indicator .voice-icon').forEach(el => {
            const isDm = !!el.closest('.dm-item');
            swapVoiceIcon(el, isDm ? 'phone' : 'volume', 'xs');
          });
          list.querySelectorAll('.channel-voice-user .cvu-mic').forEach(el => {
            swapVoiceIcon(el, el.classList.contains('is-muted') ? 'micOff' : 'mic', 'xs');
          });
          list.querySelectorAll('.channel-voice-user .cvu-deafen').forEach(el => {
            swapVoiceIcon(el, el.classList.contains('is-deafened') ? 'headphonesOff' : 'headphones', 'xs');
          });
        });
      } finally {
        syncingVoiceIcons = false;
      }
    }

    function scheduleVoiceIconSync() {
      if (voiceIconRaf) return;
      voiceIconRaf = requestAnimationFrame(() => {
        voiceIconRaf = 0;
        syncVoiceDynamicIcons();
      });
    }

    if (voiceBarEl) {
      new MutationObserver(syncVoiceDynamicIcons).observe(voiceBarEl, { childList: true, subtree: true });
    }
    ['voice-mute-btn', 'voice-deafen-btn', 'voice-mute-btn-header', 'voice-deafen-btn-header', 'voice-cam-btn', 'screen-share-btn']
      .forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        new MutationObserver(syncVoiceDynamicIcons).observe(el, {
          childList: true, attributes: true, attributeFilter: ['class'],
        });
      });
    [channelListEl, dmListEl].forEach(list => {
      if (!list) return;
      new MutationObserver(scheduleVoiceIconSync).observe(list, { childList: true, subtree: true });
    });

    // 5. Right Bento Members card live online count badge (without touching data-i18n node)
    const usersTitle = document.querySelector('#right-sidebar-users .panel-title');
    const onlineUsersEl = document.getElementById('online-users');
    let onlineCountEl = null;
    if (usersTitle && !usersTitle.querySelector('.nagi-online-count')) {
      onlineCountEl = document.createElement('span');
      onlineCountEl.className = 'nagi-online-count';
      onlineCountEl.id = 'nagi-online-count';
      usersTitle.appendChild(onlineCountEl);
    }

    function syncOnlineCount() {
      if (!onlineCountEl || !onlineUsersEl) return;
      const totalRows = onlineUsersEl.querySelectorAll('.user-item').length;
      if (totalRows === 0) {
        onlineCountEl.textContent = '';
        return;
      }
      const onlineCount = onlineUsersEl.querySelectorAll('.user-item:not(.offline)').length;
      onlineCountEl.textContent = `(${onlineCount})`;
    }

    if (onlineUsersEl) {
      new MutationObserver(syncOnlineCount).observe(onlineUsersEl, { childList: true, subtree: true });
    }

    // 6. Composer Quick-Sticker Strip
    let quickStrip = null;
    let quickLabelEl = null;
    let quickSwitchEl = null;
    let quickListEl = null;
    let quickMoreBtn = null;
    let quickHintEl = null;
    let activePackKey = 'NAGI蛙蛙';
    try {
      const savedPack = sessionStorage.getItem('nagi_quick_pack');
      if (savedPack) activePackKey = savedPack;
    } catch { /* ignore */ }

    if (messageInputArea && !document.getElementById('nagi-quick-strip')) {
      quickStrip = document.createElement('div');
      quickStrip.id = 'nagi-quick-strip';
      quickStrip.className = 'nagi-quick-strip';
      quickStrip.setAttribute('data-haven-region', 'quick-stickers');

      const left = document.createElement('div');
      left.className = 'nagi-quick-left';

      quickLabelEl = document.createElement('span');
      quickLabelEl.className = 'nagi-quick-label';

      quickSwitchEl = document.createElement('div');
      quickSwitchEl.className = 'nagi-quick-pack-switch';
      quickSwitchEl.setAttribute('role', 'tablist');

      quickListEl = document.createElement('div');
      quickListEl.className = 'nagi-quick-list';

      quickMoreBtn = document.createElement('button');
      quickMoreBtn.type = 'button';
      quickMoreBtn.className = 'nagi-quick-more';
      quickMoreBtn.innerHTML = svg('plus', 'xs');
      quickMoreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const app = window.app;
        if (!app || typeof app._toggleEmojiPicker !== 'function') return;
        const picker = document.getElementById('emoji-picker');
        app._aimEmojiAtComposer?.();
        app._emojiPickerContext = 'main';
        const alreadyOpenOnStickers = picker && picker.style.display === 'flex' && app._emojiPickerSection === 'sticker';
        if (picker && picker.style.display === 'flex') {
          app._toggleEmojiPicker();
          if (alreadyOpenOnStickers) return;
        }
        app._emojiPickerSection = 'sticker';
        app._activeStickerPack = activePackKey;
        app._toggleEmojiPicker(quickMoreBtn);
        clampMobileEmojiPicker();
      });

      left.append(quickLabelEl, quickSwitchEl, quickListEl, quickMoreBtn);

      quickHintEl = document.createElement('span');
      quickHintEl.className = 'nagi-quick-hint';

      quickStrip.append(left, quickHintEl);
      messageInputArea.parentNode.insertBefore(quickStrip, messageInputArea);
    }

    // 6a-2. Living NAGI / Cocoa companion perched flush on top of the composer dock
    let composerMascot = document.getElementById('nagi-composer-mascot');
    let composerMascotImg = composerMascot?.querySelector('img') || null;
    let composerMascotBubble = composerMascot?.querySelector('.nagi-mascot-bubble') || null;
    let mascotSleepTimer = null;
    let mascotTypingTimer = null;
    let mascotHappyTimer = null;
    let mascotBubbleTimer = null;
    let mascotTapCount = 0;
    let mascotTapResetTimer = null;
    let lastKeywordSparkAt = 0;

    function spawnPondParticles(hostEl, symbols, spreadPx = 36) {
      if (!hostEl || prefersReducedMotion() || !isNagiTheme()) return;
      symbols.forEach((sym, i) => {
        const p = document.createElement('span');
        p.className = 'nagi-pond-spark';
        p.textContent = sym;
        const angle = (-135 + (symbols.length > 1 ? (90 / (symbols.length - 1)) * i : 45) + (Math.random() * 18 - 9)) * (Math.PI / 180);
        const dist = spreadPx * (0.75 + Math.random() * 0.45);
        p.style.setProperty('--spark-dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
        p.style.setProperty('--spark-dy', `${(Math.sin(angle) * dist - 14).toFixed(1)}px`);
        p.style.animationDelay = `${i * 45}ms`;
        hostEl.appendChild(p);
        setTimeout(() => p.remove(), 1100 + i * 45);
      });
    }

    function showMascotBubble(text, durationMs = 2600) {
      if (!composerMascot || !composerMascotBubble || !text || !isNagiTheme()) return;
      composerMascotBubble.textContent = text;
      composerMascotBubble.classList.add('is-shown');
      if (mascotBubbleTimer) clearTimeout(mascotBubbleTimer);
      mascotBubbleTimer = setTimeout(() => {
        mascotBubbleTimer = null;
        composerMascotBubble.classList.remove('is-shown');
      }, durationMs);
    }

    function resetMascotSleepTimer(delayMs = 10000) {
      if (!composerMascot) return;
      composerMascot.classList.remove('is-sleepy');
      if (mascotSleepTimer) clearTimeout(mascotSleepTimer);
      mascotSleepTimer = setTimeout(() => {
        if (!document.hidden && isNagiTheme() && !composerMascot.classList.contains('is-focused') && !composerMascot.classList.contains('is-typing')) {
          composerMascot.classList.add('is-sleepy');
        }
      }, delayMs);
    }

    function triggerMascotTyping() {
      if (!composerMascot || !isNagiTheme()) return;
      resetMascotSleepTimer();
      composerMascot.classList.add('is-typing');
      if (mascotTypingTimer) clearTimeout(mascotTypingTimer);
      mascotTypingTimer = setTimeout(() => {
        mascotTypingTimer = null;
        composerMascot?.classList.remove('is-typing');
      }, 1700);
    }

    function clearMascotHop() {
      if (mascotHappyTimer) {
        clearTimeout(mascotHappyTimer);
        mascotHappyTimer = null;
      }
      composerMascot?.classList.remove('is-happy');
    }

    function triggerMascotHop(moodText, particles) {
      if (!composerMascot || !isNagiTheme()) return;
      resetMascotSleepTimer();
      clearMascotHop();
      if (!prefersReducedMotion()) {
        void (composerMascotImg || composerMascot).offsetWidth;
        composerMascot.classList.add('is-happy');
        // Safety fallback if animationend doesn't fire (e.g. hidden tab / reduced motion)
        mascotHappyTimer = setTimeout(clearMascotHop, 560);
      }
      if (moodText) showMascotBubble(moodText, 2400);
      if (particles && particles.length) {
        const anchor = composerMascot.querySelector('.nagi-mascot-fx') || composerMascot;
        spawnPondParticles(anchor, particles, 34);
      }
    }

    function reactToSentText(rawText) {
      triggerSnowPuff();
      const txt = String(rawText || '').trim();
      if (!txt || !isNagiTheme()) {
        triggerMascotHop();
        return;
      }
      const now = Date.now();
      if (now - lastKeywordSparkAt < 15000) {
        triggerMascotHop();
        return;
      }
      const zh = isZh();
      if (/下雪|好冷|冻死|雪花|冬天|天冷|飘雪|snow|cold|winter/i.test(txt)) {
        lastKeywordSparkAt = now;
        triggerMascotHop(zh ? '天冷记得加衣 ❄️' : 'Stay warm! ❄️', ['❄️', '✦']);
      } else if (/晚安|好梦|睡了|困死|早点睡|good\s*night|\bgn\b/i.test(txt)) {
        lastKeywordSparkAt = now;
        triggerMascotHop(zh ? '晚安好梦 🌙' : 'Sweet dreams 🌙', ['🌙', '✦', 'z']);
      } else if (/抱抱|贴贴|爱你|喜欢你|么么|❤️|❤|💕|hug|love/i.test(txt)) {
        lastKeywordSparkAt = now;
        triggerMascotHop(zh ? '贴贴一下 ♡' : 'Warm hugs ♡', ['♡', '✦', '✿']);
      } else if (/饼干|零食|饿了|干饭|奶茶|蛋糕|cookie|snack/i.test(txt)) {
        lastKeywordSparkAt = now;
        triggerMascotHop(zh ? '分我一口 🍪' : 'Share a bite! 🍪', ['🍪', '✦']);
      } else if (/哈哈|hhh|笑死|lmao|\blol\b/i.test(txt)) {
        lastKeywordSparkAt = now;
        triggerMascotHop(zh ? '哈哈哈哈 ♪' : 'Hehehe ♪', ['♪', '✦']);
      } else {
        triggerMascotHop();
      }
    }

    if (messageInputArea && messageInputArea.parentNode && !composerMascot) {
      composerMascot = document.createElement('div');
      composerMascot.id = 'nagi-composer-mascot';
      composerMascot.className = 'nagi-composer-mascot';

      const zzz = document.createElement('span');
      zzz.className = 'nagi-mascot-zzz';
      zzz.setAttribute('aria-hidden', 'true');
      zzz.innerHTML = '<i>z</i><i>z</i><i>Z</i>';

      composerMascotBubble = document.createElement('span');
      composerMascotBubble.className = 'nagi-mascot-bubble';
      composerMascotBubble.setAttribute('aria-hidden', 'true');

      const fx = document.createElement('span');
      fx.className = 'nagi-mascot-fx';
      fx.setAttribute('aria-hidden', 'true');

      composerMascotImg = document.createElement('img');
      composerMascotImg.src = '/nagi/nagi-sleep.png';
      composerMascotImg.alt = '';
      composerMascotImg.decoding = 'async';

      composerMascotImg.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isNagiTheme()) return;
        mascotTapCount += 1;
        if (mascotTapResetTimer) clearTimeout(mascotTapResetTimer);
        mascotTapResetTimer = setTimeout(() => { mascotTapCount = 0; }, 3400);

        const zh = isZh();
        const isCocoa = currentTheme() === 'nagi-cocoa';
        const hour = new Date().getHours();
        if (mascotTapCount >= 5) {
          mascotTapCount = 0;
          triggerMascotHop(
            zh ? (isCocoa ? '可可被rua开心啦 ✨' : '哇！被疯狂rua啦 ✨') : 'Super happy pet combo! ✨',
            ['🌿', '♡', '✦', '🍪', '♪', '✿']
          );
          return;
        }
        let quips;
        if (hour >= 23 || hour < 5) {
          quips = zh
            ? ['深夜池塘也很安静呢 🌙', '还不睡嘛~', '陪你聊会儿', '呼呼…']
            : ['Quiet late-night pond 🌙', 'Still awake?', 'Cozy vibes~'];
        } else if (hour >= 6 && hour < 10) {
          quips = zh
            ? ['早安！今天也要开心 🌿', '刚睡醒伸个懒腰~', '早起的蛙蛙有饼干吃']
            : ['Good morning! 🌿', 'Fresh pond dew~', 'Ready for today?'];
        } else if (isCocoa) {
          quips = zh
            ? ['要来块小饼干吗 🍪', '可可正在偷懒中~', '摸摸小熊耳', '奶霜可可最暖啦']
            : ['Want a cookie? 🍪', 'Cocoa is cozy~', 'Warm cocoa break!'];
        } else {
          quips = zh
            ? ['呱？在叫我吗', '摸摸头~', '池塘水温刚刚好 🌿', '偷偷听你们聊天', '今天聊点什么呀']
            : ['Ribbit? 🌿', 'Headpats appreciated~', 'Listening in!', 'Pond water is nice~'];
        }
        const pick = quips[Math.floor(Math.random() * quips.length)];
        triggerMascotHop(pick, [isCocoa ? '🍪' : '🌿', '✦']);
      });

      composerMascotImg.addEventListener('animationend', (e) => {
        if (e.animationName === 'nagi-mascot-hop') clearMascotHop();
      });

      composerMascot.append(zzz, composerMascotBubble, fx, composerMascotImg);
      const DOCK_TOP_IDS = [
        'timeout-notice',
        'reply-bar',
        'image-queue-bar',
        'tag-queue-bar',
        'tag-frequent-bar',
        'upload-progress-bar',
        'read-only-note',
        'nagi-quick-strip',
        'nagi-quote-bar',
        'message-input-area',
      ];
      let dockTopTarget = null;
      const dockParent = messageInputArea.parentNode;
      for (const id of DOCK_TOP_IDS) {
        const el = document.getElementById(id);
        if (el && el.parentNode === dockParent) {
          dockTopTarget = el;
          break;
        }
      }
      dockParent.insertBefore(composerMascot, dockTopTarget || quickStrip || messageInputArea);
      resetMascotSleepTimer(1800);
    }

    function ensureComposerMascotOnTop() {
      if (!composerMascot || !messageInputArea || !messageInputArea.parentNode) return;
      const parent = messageInputArea.parentNode;
      const firstDockBar = [
        'timeout-notice', 'reply-bar', 'image-queue-bar', 'tag-queue-bar',
        'tag-frequent-bar', 'upload-progress-bar', 'read-only-note',
        'nagi-quick-strip', 'nagi-quote-bar', 'message-input-area',
      ].map(id => document.getElementById(id)).find(el => el && el.parentNode === parent);
      if (firstDockBar && composerMascot.nextElementSibling !== firstDockBar) {
        parent.insertBefore(composerMascot, firstDockBar);
      }
    }

    let lastMascotTheme = '';
    function syncComposerMascotTheme() {
      if (!composerMascotImg) return;
      const t = currentTheme();
      const desired = t === 'nagi-cocoa'
        ? '/nagi/cocoa-sleep.png'
        : '/nagi/nagi-sleep.png';
      if (composerMascotImg.getAttribute('src') !== desired) {
        composerMascotImg.setAttribute('src', desired);
      }
      if (lastMascotTheme && lastMascotTheme !== t && isNagiTheme(t)) {
        triggerMascotHop(
          isZh() ? `切换到${themeLabel(t)} ✦` : `${themeLabel(t)} ✦`,
          ['✦', '🌿']
        );
      }
      lastMascotTheme = t;
    }

    // 6a-3. Pond Roaming Cameo Easter Egg System (NAGI & Cocoa periodically peek from grounded UI edges)
    const CAMEO_CAST = [
      {
        id: 'nagi-peek-wall',
        spots: ['chat-edge-right', 'chat-edge-left'],
        src: '/nagi/nagi-peek.png',
        wallSide: 'left',
        edgePull: '25%',
        width: '3.95rem',
        mobileWidth: '3.45rem',
        zh: ['被你发现啦！', '偷偷看一眼~', '池塘巡逻中 🌿'],
        en: ['Caught me peeking!', 'Just checking in~', 'Pond patrol 🌿'],
        sparks: ['🌿', '✦'],
      },
      {
        id: 'cocoa-peek-wall',
        spots: ['chat-edge-right', 'chat-edge-left'],
        src: '/nagi/cocoa-peek.webp',
        wallSide: 'left',
        edgePull: '31%',
        width: '5.3rem',
        mobileWidth: '4.6rem',
        bubbleGap: '-1.2rem',
        zh: ['可可路过看一眼~', '有在聊什么好玩的？', '探头！🐻'],
        en: ['Cocoa peeking by~', 'What are we chatting about?', 'Peek! 🐻'],
        sparks: ['🍪', '✦'],
      },
      {
        id: 'nagi-brand-wall',
        spots: ['chat-edge-right', 'chat-edge-left'],
        src: '/nagi/nagi-brand-peek.png',
        wallSide: 'right',
        edgePull: '0%',
        width: '3.15rem',
        mobileWidth: '2.75rem',
        zh: ['暗中观察…', '嘿嘿被抓到了', '我就在边上看着哦'],
        en: ['Observing quietly…', 'Hehe caught!', 'Right here on the edge~'],
        sparks: ['🌿', '♪'],
      },
      {
        id: 'cocoa-cookie-guest',
        spots: ['composer-guest'],
        src: '/nagi/cocoa-cookie.webp',
        zh: ['给你留了一块饼干 🍪', '聊累了吃口点心吧~', '可可来串门啦！'],
        en: ['Saved you a cookie 🍪', 'Snack break~', 'Cocoa stopped by!'],
        sparks: ['🍪', '♡', '✦'],
      },
      {
        id: 'cocoa-happy-guest',
        spots: ['composer-guest', 'corner-pop'],
        src: '/nagi/cocoa-happy.webp',
        zh: ['今天气氛真好呀 ✨', '可可超开心！', '贴贴大家~'],
        en: ['Cozy vibes today ✨', 'Cocoa is super happy!', 'Yay!'],
        sparks: ['♡', '✦', '✿'],
      },
      {
        id: 'nagi-hi-guest',
        spots: ['composer-guest', 'corner-pop'],
        src: '/nagi/nagi-hi.png',
        zh: ['哈喽！蛙蛙来打招呼啦 👋', '大家今天过得怎么样？', '路过比个耶~'],
        en: ['Hiya from NAGI! 👋', 'How is everyone doing?', 'Just saying hi~'],
        sparks: ['🌿', '✦', '♪'],
      },
      {
        id: 'nagi-hug-corner',
        spots: ['corner-pop', 'composer-guest'],
        src: '/nagi/nagi-hug.png',
        zh: ['送你一个池塘抱抱 ♡', '辛苦啦，休息一下吧', '抱紧！'],
        en: ['Pond hug delivery ♡', 'Take a cozy breather~', 'Big hug!'],
        sparks: ['♡', '✿', '✦'],
      },
      {
        id: 'nagi-laugh-corner',
        spots: ['corner-pop'],
        src: '/nagi/nagi-laugh.png',
        zh: ['哈哈哈聊得好开心！', '池塘里充满快活的空气 ♪', '蛙蛙被逗笑啦'],
        en: ['Hehehe love this chat!', 'Good vibes in the pond ♪'],
        sparks: ['♪', '✦'],
      },
      {
        id: 'cocoa-shy-corner',
        spots: ['corner-pop'],
        src: '/nagi/cocoa-shy.webp',
        zh: ['才、才不是在偷看你们聊天…', '呜哇被发现了 >_<', '可可害羞躲起来了'],
        en: ['N-not peeking at all…', 'Eek, spotted! >_<'],
        sparks: ['♡', '✦'],
      },
      {
        id: 'nagi-sleepy-corner',
        spots: ['corner-pop'],
        src: '/nagi/nagi-sleepy.png',
        zh: ['有点困了…打个哈欠 🌙', '池塘边微风好舒服', 'zZz…'],
        en: ['Getting sleepy… 🌙', 'Gentle pond breeze~'],
        sparks: ['🌙', 'z'],
      },
    ];

    let cameoNextTimer = null;
    let cameoHideTimer = null;
    let activeCameoEl = null;
    let activeCameoHovered = false;
    let lastCameoSpot = '';
    let lastCameoId = '';

    function isAnyModalBlocking() {
      const ids = ['settings-modal', 'nagi-frame-studio-modal', 'activities-modal', 'create-channel-modal'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && isElVisible(el)) return true;
      }
      return false;
    }

    function isMsgToolbarActive() {
      if (!messageArea) return false;
      try {
        return !!messageArea.querySelector(
          '.msg-selected, .msg-toolbar:hover, .msg-toolbar:focus-within, .msg-toolbar-more:hover, .msg-toolbar-more:focus-within'
        );
      } catch {
        return !!messageArea.querySelector('.msg-selected');
      }
    }

    function pickSafeRightEdgeTopPct() {
      if (!messageArea) return null;
      const areaRect = messageArea.getBoundingClientRect();
      if (!areaRect.height || areaRect.height < 260) return null;
      const obstacles = Array.from(messageArea.querySelectorAll('.msg-dots-btn, .msg-toolbar, .msg-toolbar-overflow'))
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0 && r.right >= areaRect.right - 96 && r.bottom > areaRect.top && r.top < areaRect.bottom);
      const cameoH = 92;
      const candidates = [24, 38, 52, 18, 62];
      for (const pct of candidates) {
        const y0 = areaRect.top + (areaRect.height * pct) / 100 - 12;
        const y1 = y0 + cameoH + 24;
        const hits = obstacles.some((r) => r.bottom > y0 && r.top < y1);
        if (!hits) return pct;
      }
      return null;
    }

    function dismissActiveCameo(immediate) {
      if (cameoHideTimer) { clearTimeout(cameoHideTimer); cameoHideTimer = null; }
      const el = activeCameoEl;
      if (!el) return;
      activeCameoEl = null;
      activeCameoHovered = false;
      if (immediate) {
        el.remove();
        return;
      }
      el.classList.remove('is-in');
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 420);
    }

    function scheduleNextCameo(minMs, maxMs) {
      if (cameoNextTimer) clearTimeout(cameoNextTimer);
      const delay = minMs + Math.floor(Math.random() * Math.max(1000, maxMs - minMs));
      cameoNextTimer = setTimeout(() => {
        cameoNextTimer = null;
        trySpawnCameo();
      }, delay);
    }

    function trySpawnCameo() {
      try {
        if (localStorage.getItem('nagi_cameos_off') === '1') return;
      } catch { /* ignore */ }
      if (document.hidden || !isNagiTheme() || prefersReducedMotion() || isAnyModalBlocking()) {
        scheduleNextCameo(24000, 40000);
        return;
      }
      if (isMsgToolbarActive()) {
        scheduleNextCameo(12000, 20000);
        return;
      }
      if (document.body.classList.contains('nagi-kb-open') || document.body.classList.contains('ios-keyboard-open')) {
        scheduleNextCameo(20000, 32000);
        return;
      }
      if (!mainEl || !messageArea || messageArea.style.display === 'none') {
        scheduleNextCameo(18000, 30000);
        return;
      }

      const narrow = window.innerWidth <= 768;
      const allowedSpots = narrow
        ? ['chat-edge-right', 'chat-edge-left']
        : ['chat-edge-right', 'chat-edge-left', 'composer-guest', 'corner-pop'];
      const spotPool = allowedSpots.filter(s => s !== lastCameoSpot);
      let spot = (spotPool.length ? spotPool : allowedSpots)[Math.floor(Math.random() * (spotPool.length || allowedSpots.length))];
      let safeRightTopPct = null;
      if (spot === 'chat-edge-right') {
        safeRightTopPct = pickSafeRightEdgeTopPct();
        if (narrow && safeRightTopPct === null) {
          spot = 'chat-edge-left';
        }
      }

      const hour = new Date().getHours();
      let candidates = CAMEO_CAST.filter(c => c.spots.includes(spot) && c.id !== lastCameoId);
      if (!candidates.length) candidates = CAMEO_CAST.filter(c => c.spots.includes(spot));
      // Late night slightly boosts sleepy cameo when corner-pop is chosen
      if ((hour >= 23 || hour < 5) && spot === 'corner-pop' && Math.random() < 0.45) {
        const sleepy = candidates.find(c => c.id === 'nagi-sleepy-corner');
        if (sleepy) candidates = [sleepy];
      }
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      if (!chosen) {
        scheduleNextCameo(42000, 72000);
        return;
      }

      // Mount in the right grounded anchor container
      let mountHost = messageArea;
      if ((spot === 'composer-guest' || spot === 'corner-pop') && composerMascot && !composerMascot.hidden) {
        mountHost = composerMascot;
      }

      dismissActiveCameo(true);
      lastCameoSpot = spot;
      lastCameoId = chosen.id;

      const wrap = document.createElement('div');
      wrap.className = `nagi-roam-cameo spot-${spot}`;
      wrap.setAttribute('aria-hidden', 'true');
      if (spot === 'chat-edge-right' || spot === 'chat-edge-left') {
        const nativeWall = chosen.wallSide || 'right';
        const targetWall = spot === 'chat-edge-right' ? 'right' : 'left';
        if (nativeWall !== targetWall) wrap.classList.add('is-flipped');
        if (chosen.edgePull) wrap.style.setProperty('--cameo-edge-pull', chosen.edgePull);
        if (chosen.width) wrap.style.setProperty('--cameo-w', chosen.width);
        if (chosen.mobileWidth) wrap.style.setProperty('--cameo-w-mobile', chosen.mobileWidth);
        if (chosen.bubbleGap) wrap.style.setProperty('--cameo-bubble-gap', chosen.bubbleGap);
        if (spot === 'chat-edge-right' && safeRightTopPct !== null) {
          wrap.style.top = `${safeRightTopPct}%`;
        }
      }

      const bubble = document.createElement('span');
      bubble.className = 'nagi-roam-bubble';

      const fx = document.createElement('span');
      fx.className = 'nagi-roam-fx';

      const sprite = document.createElement('span');
      sprite.className = 'nagi-roam-sprite';

      const img = document.createElement('img');
      img.src = chosen.src;
      img.alt = '';
      img.decoding = 'async';

      sprite.appendChild(img);
      wrap.append(bubble, fx, sprite);
      mountHost.appendChild(wrap);
      activeCameoEl = wrap;

      const stayMs = 6800 + Math.floor(Math.random() * 2200);
      let clicked = false;

      wrap.addEventListener('mouseenter', () => {
        activeCameoHovered = true;
        if (cameoHideTimer) { clearTimeout(cameoHideTimer); cameoHideTimer = null; }
      });
      wrap.addEventListener('mouseleave', () => {
        activeCameoHovered = false;
        if (!clicked && activeCameoEl === wrap) {
          cameoHideTimer = setTimeout(() => {
            dismissActiveCameo(false);
            scheduleNextCameo(42000, 78000);
          }, 1800);
        }
      });
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        if (clicked) return;
        clicked = true;
        if (cameoHideTimer) { clearTimeout(cameoHideTimer); cameoHideTimer = null; }
        const lines = isZh() ? chosen.zh : chosen.en;
        bubble.textContent = lines[Math.floor(Math.random() * lines.length)];
        wrap.classList.add('is-spotted');
        spawnPondParticles(fx, chosen.sparks || ['✦', '🌿'], 32);
        cameoHideTimer = setTimeout(() => {
          dismissActiveCameo(false);
          scheduleNextCameo(45000, 82000);
        }, 2100);
      });

      const reveal = () => {
        if (activeCameoEl !== wrap) return;
        if (isMsgToolbarActive()) {
          dismissActiveCameo(true);
          scheduleNextCameo(12000, 20000);
          return;
        }
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (activeCameoEl === wrap && !isMsgToolbarActive()) wrap.classList.add('is-in');
          });
        });
        cameoHideTimer = setTimeout(() => {
          if (activeCameoHovered || clicked) return;
          dismissActiveCameo(false);
          scheduleNextCameo(42000, 78000);
        }, stayMs);
      };

      if (img.complete) reveal();
      else {
        img.addEventListener('load', reveal, { once: true });
        img.addEventListener('error', () => {
          dismissActiveCameo(true);
          scheduleNextCameo(42000, 72000);
        }, { once: true });
      }
    }

    if (messageArea) {
      // Immediately clear active cameo when user taps any message action trigger/toolbar
      messageArea.addEventListener('pointerdown', (e) => {
        if (!activeCameoEl) return;
        if (e.target && e.target.closest && e.target.closest('.msg-dots-btn, .msg-toolbar, .msg-toolbar-more, .msg-toolbar-overflow')) {
          dismissActiveCameo(false);
          scheduleNextCameo(24000, 42000);
        }
      }, true);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        dismissActiveCameo(true);
      } else if (!cameoNextTimer && !activeCameoEl) {
        scheduleNextCameo(18000, 36000);
      }
    });
    // First gentle welcome cameo ~14s after opening chat
    scheduleNextCameo(13000, 17000);

    // Clamp #emoji-picker & #gif-picker cleanly above composer on mobile (<= 768px)
    const clampingPickers = new WeakSet();
    function clampMobileComposerPicker(picker) {
      if (!picker || clampingPickers.has(picker) || !isNagiTheme() || window.innerWidth > 768) return;
      if (picker.style.display === 'none' || !picker.style.display) return;
      const anchor = (quickStrip && quickStrip.offsetParent !== null) ? quickStrip : messageInputArea;
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      let bottomPx = 112;
      if (anchor) {
        const rect = anchor.getBoundingClientRect();
        bottomPx = Math.max(8, Math.round(window.innerHeight - rect.top + 6));
      }
      const maxH = Math.max(180, Math.min(Math.round(vh * 0.58), window.innerHeight - bottomPx - 12));
      const nextBottom = bottomPx + 'px';
      const nextMaxH = maxH + 'px';
      if (picker.style.top === 'auto' && picker.style.bottom === nextBottom && picker.style.maxHeight === nextMaxH) return;
      clampingPickers.add(picker);
      try {
        picker.style.top = 'auto';
        picker.style.bottom = nextBottom;
        picker.style.maxHeight = nextMaxH;
      } finally {
        clampingPickers.delete(picker);
      }
    }

    function syncMobileDockOffset() {
      const rootEl = document.documentElement;
      if (!isNagiTheme() || window.innerWidth > 768) {
        rootEl.style.removeProperty('--nagi-dock-offset');
        return;
      }
      const anchor = (quickStrip && quickStrip.offsetParent !== null) ? quickStrip : messageInputArea;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      if (!rect || rect.height <= 0) return;
      const offsetPx = Math.max(64, Math.min(Math.round(window.innerHeight - rect.top + 8), Math.round(window.innerHeight * 0.55)));
      rootEl.style.setProperty('--nagi-dock-offset', `${offsetPx}px`);
    }

    function clampMobileEmojiPicker() {
      syncMobileDockOffset();
      clampMobileComposerPicker(document.getElementById('emoji-picker'));
      clampMobileComposerPicker(document.getElementById('gif-picker'));
      const sp = document.getElementById('status-picker');
      if (sp && sp.style.display && sp.style.display !== 'none') {
        positionStatusPicker(sp);
      }
    }

    ['emoji-picker', 'gif-picker'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      new MutationObserver(() => {
        if (el.style.display === 'flex') {
          requestAnimationFrame(() => clampMobileComposerPicker(el));
        } else if (el.style.maxHeight) {
          el.style.removeProperty('max-height');
        }
      }).observe(el, { attributes: true, attributeFilter: ['style'] });
    });
    window.addEventListener('resize', clampMobileEmojiPicker);
    window.visualViewport?.addEventListener('resize', clampMobileEmojiPicker);

    function pickCuratedStickers(stickers, packDef) {
      const inPack = stickers.filter(s => (s.pack_name || 'General') === packDef.key);
      if (inPack.length === 0) return [];
      const byName = new Map(inPack.map(s => [s.name, s]));
      const chosen = [];
      const seen = new Set();
      for (const name of packDef.names) {
        const hit = byName.get(name);
        if (hit && !seen.has(hit.name)) {
          chosen.push(hit);
          seen.add(hit.name);
        }
      }
      for (const s of inPack) {
        if (chosen.length >= 8) break;
        if (!seen.has(s.name)) {
          chosen.push(s);
          seen.add(s.name);
        }
      }
      return chosen.slice(0, 8);
    }

    let lastStickerSig = '';
    function renderQuickStrip(force) {
      if (!quickStrip || !quickListEl) return;
      const app = window.app;
      const stickers = Array.isArray(app?.stickers) ? app.stickers : [];

      if (quickLabelEl) quickLabelEl.textContent = isZh() ? '常用表情' : 'Quick';
      if (quickHintEl) quickHintEl.textContent = isZh() ? 'Enter 发送' : 'Enter to send';
      if (quickMoreBtn) {
        const moreTitle = isZh() ? '全部贴纸' : 'All stickers';
        quickMoreBtn.title = moreTitle;
        quickMoreBtn.setAttribute('aria-label', moreTitle);
      }

      if (stickers.length === 0) {
        quickStrip.classList.remove('is-ready');
        return;
      }

      // Build available pack list (Frog & Cocoa first if present, else fallback to first packs)
      const availablePacks = [];
      for (const def of CURATED_PACKS) {
        if (stickers.some(s => (s.pack_name || 'General') === def.key)) {
          availablePacks.push(def);
        }
      }
      if (availablePacks.length === 0) {
        const names = [...new Set(stickers.map(s => s.pack_name || 'General'))];
        names.slice(0, 2).forEach(k => availablePacks.push({ key: k, labelZh: k, labelEn: k, names: [] }));
      }
      if (!availablePacks.some(p => p.key === activePackKey)) {
        activePackKey = availablePacks[0].key;
      }

      const sig = `${activePackKey}|${isZh() ? 'zh' : 'en'}|${stickers.length}|${stickers[0]?.name || ''}|${stickers[stickers.length - 1]?.name || ''}`;
      if (!force && sig === lastStickerSig) {
        syncQuickStripVisibility();
        return;
      }
      lastStickerSig = sig;

      // Render pack switcher pills
      quickSwitchEl.replaceChildren();
      if (availablePacks.length > 1) {
        quickSwitchEl.style.display = '';
        availablePacks.forEach(p => {
          const tab = document.createElement('button');
          tab.type = 'button';
          tab.className = 'nagi-quick-pack-tab' + (p.key === activePackKey ? ' active' : '');
          tab.setAttribute('role', 'tab');
          tab.setAttribute('aria-selected', String(p.key === activePackKey));
          tab.textContent = isZh() ? p.labelZh : p.labelEn;
          tab.title = p.key;
          tab.addEventListener('click', () => {
            if (activePackKey === p.key) return;
            activePackKey = p.key;
            try { sessionStorage.setItem('nagi_quick_pack', activePackKey); } catch { /* ignore */ }
            renderQuickStrip(true);
          });
          quickSwitchEl.appendChild(tab);
        });
      } else {
        quickSwitchEl.style.display = 'none';
      }

      // Render curated sticker buttons
      const activeDef = availablePacks.find(p => p.key === activePackKey) || availablePacks[0];
      const chosen = pickCuratedStickers(stickers, activeDef);
      const frag = document.createDocumentFragment();
      chosen.forEach(sticker => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nagi-quick-btn';
        btn.title = `:${sticker.name}:`;
        btn.setAttribute('aria-label', sticker.name);
        const img = document.createElement('img');
        img.src = sticker.url;
        img.alt = `:${sticker.name}:`;
        img.loading = 'lazy';
        img.decoding = 'async';
        btn.appendChild(img);
        btn.addEventListener('click', () => {
          window.app?._sendStickerMessage?.(sticker.url);
          triggerMascotHop();
        });
        frag.appendChild(btn);
      });
      quickListEl.replaceChildren(frag);
      quickStrip.classList.toggle('is-ready', chosen.length > 0);
      syncQuickStripVisibility();
    }

    if (messageInput && !messageInput.hasAttribute('autocomplete')) {
      messageInput.setAttribute('autocomplete', 'off');
    }

    // 6b. Visual Quote Card Dock (renders styled quote boxes above composer instead of raw `> ` lines)
    const QUOTE_STORAGE_PREFIX = 'haven_visual_quotes';
    const pendingQuotesMain = new Map();   // channelCode -> QuoteItem[]
    const pendingQuotesThread = new Map(); // threadParentId -> QuoteItem[]
    let loadedQuotesUid = null;

    let mainQuoteBar = document.getElementById('nagi-quote-bar');
    if (messageInputArea && !mainQuoteBar) {
      mainQuoteBar = document.createElement('div');
      mainQuoteBar.id = 'nagi-quote-bar';
      mainQuoteBar.className = 'nagi-quote-bar';
      mainQuoteBar.setAttribute('aria-live', 'polite');
      messageInputArea.parentNode.insertBefore(mainQuoteBar, messageInputArea);
    }

    function getThreadQuoteBar() {
      let bar = document.getElementById('nagi-thread-quote-bar');
      if (bar) return bar;
      const threadInput = document.getElementById('thread-input');
      const wrap = threadInput?.closest('.thread-input-area') || threadInput?.parentNode;
      if (!wrap || !wrap.parentNode) return null;
      bar = document.createElement('div');
      bar.id = 'nagi-thread-quote-bar';
      bar.className = 'nagi-quote-bar nagi-quote-bar--thread';
      bar.setAttribute('aria-live', 'polite');
      wrap.parentNode.insertBefore(bar, wrap);
      return bar;
    }

    function quoteStorageKey(app) {
      const uid = app?.user?.id;
      return uid ? `${QUOTE_STORAGE_PREFIX}_${uid}` : QUOTE_STORAGE_PREFIX;
    }

    function loadSavedMainQuotes(app) {
      const uid = String(app?.user?.id || 'anon');
      if (loadedQuotesUid === uid) return;
      loadedQuotesUid = uid;
      try {
        const raw = localStorage.getItem(quoteStorageKey(app));
        if (!raw) return;
        const obj = JSON.parse(raw);
        if (!obj || typeof obj !== 'object') return;
        for (const [code, list] of Object.entries(obj)) {
          if (Array.isArray(list) && list.length) {
            pendingQuotesMain.set(code, list.filter(q => q && typeof q.rawQuoteBlock === 'string'));
          }
        }
      } catch { /* ignore malformed storage */ }
    }

    function persistMainQuotes(app) {
      try {
        const obj = {};
        pendingQuotesMain.forEach((list, code) => {
          if (Array.isArray(list) && list.length) obj[code] = list;
        });
        const key = quoteStorageKey(app);
        if (Object.keys(obj).length > 0) {
          localStorage.setItem(key, JSON.stringify(obj));
        } else {
          localStorage.removeItem(key);
        }
      } catch { /* ignore storage errors */ }
    }

    function extractCleanQuotedText(rawContent) {
      const normalized = String(rawContent || '').replace(/\r\n/g, '\n').trim();
      if (!normalized) return '';
      const lines = normalized.split('\n');
      let i = 0;
      while (i < lines.length && (
        /^\s*>/.test(lines[i])
        || (i > 0 && lines[i].trim() === '' && lines[i + 1] && /^\s*>/.test(lines[i + 1]))
      )) {
        i += 1;
      }
      while (i < lines.length && lines[i].trim() === '') i += 1;
      const bodyAfterQuote = lines.slice(i).join('\n').trim();
      if (bodyAfterQuote) return bodyAfterQuote;
      const unwrapped = lines
        .map(l => l.replace(/^\s*(?:>\s?)+/, ''))
        .filter((l, idx) => !(idx === 0 && /^@\S.*(?:wrote:|写道[:：])\s*$/i.test(l.trim())))
        .join('\n')
        .trim();
      return unwrapped || normalized;
    }

    function extractQuoteMedia(text) {
      const raw = String(text || '').trim();
      if (!raw) return null;
      const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
      const mediaRe = /^(\/uploads\/[^\s"'<>]+?\.(?:webp|png|jpe?g|gif|avif)(?:\?[^\s"'<>]*)?)$/i;
      let foundUrl = '';
      const rest = [];
      for (const line of lines) {
        const m = line.match(mediaRe);
        if (m && !foundUrl) {
          foundUrl = m[1];
        } else {
          rest.push(line);
        }
      }
      if (!foundUrl) return null;
      return {
        url: foundUrl,
        isSticker: /^\/uploads\/stickers\//i.test(foundUrl),
        caption: rest.join(' ').trim(),
      };
    }

    function formatQuotePreview(text) {
      return String(text || '')
        .replace(/\[sticker:[^\]]+\]/gi, isZh() ? '[贴纸]' : '[Sticker]')
        .replace(/!\[[^\]]*\]\([^)]+\)/g, isZh() ? '[图片]' : '[Image]')
        .replace(/^\s*\/uploads\/stickers\/\S+\.(?:png|jpe?g|gif|webp|avif)(?:\?\S*)?\s*$/gmi, isZh() ? '[贴纸]' : '[Sticker]')
        .replace(/^\s*\/uploads\/\S+\.(?:png|jpe?g|gif|webp|avif)(?:\?\S*)?\s*$/gmi, isZh() ? '[图片]' : '[Image]')
        .replace(/^\s*(https?:\/\/\S+\.(?:png|jpe?g|gif|webp|avif))(?:\?\S*)?\s*$/gmi, isZh() ? '[图片]' : '[Image]')
        .trim();
    }

    function buildQuoteItem(app, msgEl, isThread) {
      const contentSel = isThread ? '.thread-msg-content' : '.message-content';
      const rawContent = msgEl.dataset.rawContent || msgEl.querySelector(contentSel)?.textContent || '';
      let author = '';
      if (isThread) {
        author = msgEl.querySelector('.thread-msg-author')?.textContent
          || app._getNickname?.(parseInt(msgEl.dataset.userId, 10), msgEl.dataset.username)
          || msgEl.dataset.username
          || '';
      } else {
        author = msgEl.querySelector('.message-author')?.textContent || '';
        if (!author) {
          let prev = msgEl.previousElementSibling;
          while (prev) {
            const authorEl = prev.querySelector('.message-author');
            if (authorEl) { author = authorEl.textContent; break; }
            prev = prev.previousElementSibling;
          }
        }
      }
      author = (author || (typeof window.t === 'function' ? window.t('voice.someone') : '') || 'Someone').trim();
      const cleanBody = extractCleanQuotedText(rawContent);
      const media = extractQuoteMedia(cleanBody);
      const preview = formatQuotePreview(cleanBody) || (app._replyPreviewText?.(rawContent) || '').trim() || (isZh() ? '[消息]' : '[Message]');
      const wroteLine = (typeof window.t === 'function'
        ? window.t('thread_runtime.wrote', { author })
        : `> @${author} ${isZh() ? '写道：' : 'wrote:'}`);
      const wroteClean = wroteLine.replace(/^>\s*/, '');
      const mentionToken = `@${author}`;
      const suffixIdx = wroteClean.indexOf(mentionToken);
      const wroteSuffix = suffixIdx >= 0
        ? wroteClean.slice(suffixIdx + mentionToken.length).trim()
        : (isZh() ? '写道：' : 'wrote:');
      const bodyLines = (cleanBody || preview).split('\n').map(l => `> ${l}`).join('\n');
      const rawQuoteBlock = `${wroteLine}\n${bodyLines}\n`;
      const id = parseInt(msgEl.dataset.msgId || '', 10) || 0;
      return {
        uid: `${id || 'm'}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        id,
        author,
        wroteSuffix,
        preview,
        mediaUrl: media ? media.url : '',
        mediaKind: media ? (media.isSticker ? 'sticker' : 'image') : '',
        mediaCaption: media ? media.caption : '',
        rawQuoteBlock,
      };
    }

    function renderQuoteBar(scope, key) {
      const app = window.app;
      const isThread = scope === 'thread';
      const bar = isThread ? getThreadQuoteBar() : mainQuoteBar;
      if (!bar) return;
      const store = isThread ? pendingQuotesThread : pendingQuotesMain;
      const list = key ? (store.get(String(key)) || []) : [];

      bar.replaceChildren();
      if (!list.length) {
        bar.classList.remove('has-quotes');
        return;
      }

      const frag = document.createDocumentFragment();
      list.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'nagi-quote-card';
        card.dataset.quoteUid = item.uid;

        const content = document.createElement('div');
        content.className = 'nagi-quote-content' + (!isThread && item.id > 0 ? ' is-jumpable' : '');
        if (!isThread && item.id > 0) {
          content.title = isZh() ? '跳转到原消息' : 'Jump to original message';
          content.addEventListener('click', () => {
            window.app?._jumpToMessage?.(item.id);
          });
        }

        const authorRow = document.createElement('div');
        authorRow.className = 'nagi-quote-author';
        const mention = document.createElement('span');
        mention.className = 'nagi-quote-mention';
        mention.textContent = `@${item.author}`;
        const wrote = document.createElement('span');
        wrote.className = 'nagi-quote-wrote';
        wrote.textContent = item.wroteSuffix || (isZh() ? '写道：' : 'wrote:');
        authorRow.append(mention, wrote);

        const body = document.createElement('div');
        body.className = 'nagi-quote-body';
        const detectedMedia = item.mediaUrl
          ? { url: item.mediaUrl, isSticker: item.mediaKind === 'sticker' || /^\/uploads\/stickers\//i.test(item.mediaUrl), caption: item.mediaCaption || '' }
          : (extractQuoteMedia(item.preview) || extractQuoteMedia(extractCleanQuotedText(item.rawQuoteBlock)));
        if (detectedMedia && detectedMedia.url) {
          body.classList.add('has-media');
          const chip = document.createElement('span');
          chip.className = 'nagi-quote-media';
          const thumb = document.createElement('img');
          thumb.className = 'nagi-quote-thumb';
          thumb.src = detectedMedia.url;
          thumb.alt = '';
          thumb.loading = 'lazy';
          thumb.decoding = 'async';
          thumb.addEventListener('error', () => { thumb.style.display = 'none'; });
          const label = document.createElement('span');
          label.className = 'nagi-quote-media-label';
          label.textContent = detectedMedia.isSticker
            ? (isZh() ? '[贴纸]' : '[Sticker]')
            : (isZh() ? '[图片]' : '[Image]');
          chip.append(thumb, label);
          body.appendChild(chip);
          const captionText = formatQuotePreview(detectedMedia.caption || '');
          if (captionText) {
            const cap = document.createElement('span');
            cap.className = 'nagi-quote-media-caption';
            cap.textContent = captionText;
            body.appendChild(cap);
          }
        } else {
          body.textContent = formatQuotePreview(item.preview);
        }

        content.append(authorRow, body);

        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'nagi-quote-remove';
        const rmLabel = isZh() ? '取消引用' : 'Remove quote';
        rm.title = rmLabel;
        rm.setAttribute('aria-label', rmLabel);
        rm.innerHTML = '&times;';
        rm.addEventListener('click', (e) => {
          e.stopPropagation();
          removePendingQuote(scope, key, item.uid);
        });

        card.append(content, rm);
        frag.appendChild(card);
      });

      bar.appendChild(frag);
      bar.classList.add('has-quotes');
      if (!isThread && app && app.currentChannel === key) {
        const lastWithId = [...list].reverse().find(q => q.id > 0);
        app._pendingQuote = lastWithId ? { id: lastWithId.id, code: key } : null;
      }
    }

    function addPendingQuote(scope, key, item) {
      if (!key || !item) return;
      const store = scope === 'thread' ? pendingQuotesThread : pendingQuotesMain;
      const k = String(key);
      const list = [...(store.get(k) || [])];
      if (item.id > 0 && list.some(q => q.id === item.id)) {
        renderQuoteBar(scope, k);
        return;
      }
      list.push(item);
      store.set(k, list);
      if (scope === 'main') persistMainQuotes(window.app);
      renderQuoteBar(scope, k);
    }

    function removePendingQuote(scope, key, uid) {
      if (!key) return;
      const store = scope === 'thread' ? pendingQuotesThread : pendingQuotesMain;
      const k = String(key);
      const list = (store.get(k) || []).filter(q => q.uid !== uid);
      if (list.length) store.set(k, list);
      else store.delete(k);
      if (scope === 'main') {
        persistMainQuotes(window.app);
        const app = window.app;
        if (app && app.currentChannel === k && !list.length) {
          app._pendingQuote = null;
        }
      }
      renderQuoteBar(scope, k);
    }

    function clearPendingQuotes(scope, key) {
      if (!key) return;
      const store = scope === 'thread' ? pendingQuotesThread : pendingQuotesMain;
      const k = String(key);
      store.delete(k);
      if (scope === 'main') {
        persistMainQuotes(window.app);
        const app = window.app;
        if (app && app.currentChannel === k) app._pendingQuote = null;
      }
      renderQuoteBar(scope, k);
    }

    function syncMainQuoteBarVisibility() {
      if (!mainQuoteBar) return;
      const areaHidden = !messageArea || messageArea.style.display === 'none';
      const composerHidden = !messageInputArea || messageInputArea.style.display === 'none';
      const inputDisabled = !!messageInput?.disabled;
      mainQuoteBar.hidden = areaHidden || composerHidden || inputDisabled;
      const code = window.app?.currentChannel;
      if (code) {
        loadSavedMainQuotes(window.app);
        renderQuoteBar('main', code);
      } else {
        mainQuoteBar.classList.remove('has-quotes');
      }
    }

    // 6c. Container-aware responsive layout for composer capsule, quick strip & header
    let lastStacked = null;
    function measureActionsNaturalWidth(actionsBox) {
      if (!actionsBox) return 320;
      let total = 16; // left/right padding + divider margin
      const children = actionsBox.children;
      let visibleCount = 0;
      for (let i = 0; i < children.length; i += 1) {
        const ch = children[i];
        if (!(ch instanceof HTMLElement)) continue;
        if (ch.classList.contains('input-actions-divider')) continue;
        const cs = getComputedStyle(ch);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const w = ch.getBoundingClientRect().width || ch.offsetWidth || (ch.classList.contains('btn-gif') ? 38 : 32);
        total += w;
        visibleCount += 1;
      }
      if (visibleCount > 1) total += (visibleCount - 1) * 3;
      return total;
    }

    function syncResponsiveLayout() {
      const vw = window.innerWidth || document.documentElement.clientWidth || 1280;
      const mainW = mainEl?.clientWidth || 0;
      if (mainEl && mainW > 0) {
        mainEl.classList.toggle('nagi-header-compact', mainW < 640);
        mainEl.classList.toggle('nagi-header-xs', mainW < 470);
      }
      if (quickStrip && mainW > 0) {
        quickStrip.classList.toggle('is-compact-hint', mainW < 740);
        quickStrip.classList.toggle('is-narrow', mainW < 540);
      }
      if (messageInputArea && messageInputArea.offsetParent !== null) {
        const compactAttr = document.documentElement.hasAttribute('data-compact-composer');
        if (compactAttr) {
          messageInputArea.classList.remove('nagi-composer-stacked');
          lastStacked = false;
        } else if (vw <= 768) {
          messageInputArea.classList.add('nagi-composer-stacked');
          lastStacked = true;
        } else {
          const areaW = messageInputArea.clientWidth;
          const actionsBox = messageInputArea.querySelector(':scope > .input-actions-box');
          const actionsW = measureActionsNaturalWidth(actionsBox);
          // Comfortable inline layout needs actions + min 210px textarea + send (42px) + padding/gaps (48px)
          const baseThreshold = actionsW + 300;
          const threshold = lastStacked ? baseThreshold + 24 : baseThreshold;
          const shouldStack = areaW > 0 && areaW < threshold;
          if (shouldStack !== lastStacked) {
            messageInputArea.classList.toggle('nagi-composer-stacked', shouldStack);
            lastStacked = shouldStack;
            scheduleComposerResize();
          }
        }
      }
    }

    let responsiveRaf = 0;
    function scheduleResponsiveLayout() {
      if (responsiveRaf) return;
      responsiveRaf = requestAnimationFrame(() => {
        responsiveRaf = 0;
        syncResponsiveLayout();
      });
    }

    if (typeof ResizeObserver === 'function') {
      const layoutObs = new ResizeObserver(scheduleResponsiveLayout);
      if (mainEl) layoutObs.observe(mainEl);
      if (messageInputArea) layoutObs.observe(messageInputArea);
    }
    window.addEventListener('resize', scheduleResponsiveLayout, { passive: true });
    if (leftSidebar) {
      leftSidebar.addEventListener('transitionend', (e) => {
        if (e.propertyName === 'width') scheduleResponsiveLayout();
      });
    }

    // 7. Keep #message-input height & scrollTop accurate when drafts restore while hidden
    function syncComposerHeight() {
      const input = messageInput || document.getElementById('message-input');
      if (!input) return;
      if (input.offsetParent === null || input.clientWidth === 0) return;
      const cs = getComputedStyle(input);
      const parsedMax = parseFloat(cs.maxHeight);
      const rootFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const maxH = Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : rootFs * 7.5;
      input.style.height = 'auto';
      const sh = input.scrollHeight;
      if (input.value && sh > 0) {
        input.style.height = Math.min(sh, maxH) + 'px';
        if (sh > maxH + 1) {
          input.style.overflowY = 'auto';
        } else {
          input.style.overflowY = 'hidden';
          input.scrollTop = 0;
        }
      } else {
        input.style.height = '';
        input.style.overflowY = 'hidden';
        input.scrollTop = 0;
      }
    }

    let resizeTimer = null;
    function scheduleComposerResize() {
      syncComposerHeight();
      requestAnimationFrame(() => {
        syncComposerHeight();
        requestAnimationFrame(syncComposerHeight);
      });
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeTimer = null;
        syncComposerHeight();
      }, 80);
    }

    if (messageInput) {
      messageInput.addEventListener('focus', () => {
        composerMascot?.classList.add('is-focused');
        resetMascotSleepTimer();
      });
      messageInput.addEventListener('blur', () => {
        composerMascot?.classList.remove('is-focused');
        resetMascotSleepTimer();
      });
      messageInput.addEventListener('input', () => {
        requestAnimationFrame(syncComposerHeight);
        triggerMascotTyping();
      });
      messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          setTimeout(syncComposerHeight, 0);
        } else if (e.key === 'Escape') {
          const openDd = ['#emoji-dropdown', '#slash-dropdown', '#mention-dropdown', '#channel-dropdown', '#persona-dropdown', '#ferry-dropdown']
            .some(sel => {
              const el = document.querySelector(sel);
              return el && el.style.display !== 'none';
            });
          if (!openDd) {
            const code = window.app?.currentChannel;
            const list = code ? (pendingQuotesMain.get(String(code)) || []) : [];
            if (list.length) {
              removePendingQuote('main', code, list[list.length - 1].uid);
            }
          }
        }
      });
      if (typeof ResizeObserver === 'function') {
        let lastComposerW = messageInput.clientWidth;
        new ResizeObserver(() => {
          const w = messageInput.clientWidth;
          if (w > 0 && w !== lastComposerW) {
            lastComposerW = w;
            syncComposerHeight();
          } else if (w === 0) {
            lastComposerW = 0;
          }
        }).observe(messageInput);
      }
    }
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(() => {
        scheduleComposerResize();
      }).catch(() => {});
    }

    // 8. Remember & auto-open the last visited channel on page reload (all themes)
    const LAST_CHANNEL_PREFIX = 'haven_last_channel';
    let hadBootDeepLink = false;
    try {
      const bootParams = new URLSearchParams(window.location.search);
      hadBootDeepLink = !!(
        bootParams.get('invite')
        || bootParams.get('channel')
        || sessionStorage.getItem('haven_pending_invite')
        || sessionStorage.getItem('haven_pending_channel')
      );
    } catch { /* ignore storage errors */ }

    function hasAnySavedLastChannel() {
      try {
        if (localStorage.getItem(LAST_CHANNEL_PREFIX)) return true;
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith(LAST_CHANNEL_PREFIX + '_') && localStorage.getItem(k)) {
            return true;
          }
        }
      } catch { /* ignore */ }
      return false;
    }

    function lastChannelKey(app) {
      const uid = app?.user?.id;
      return uid ? `${LAST_CHANNEL_PREFIX}_${uid}` : LAST_CHANNEL_PREFIX;
    }

    function saveLastChannel(app, code) {
      if (typeof code !== 'string' || !code) return;
      try {
        localStorage.setItem(lastChannelKey(app), code);
      } catch { /* ignore storage errors */ }
    }

    function readLastChannel(app) {
      try {
        const key = lastChannelKey(app);
        const scoped = localStorage.getItem(key);
        if (scoped) return scoped;
        if (key !== LAST_CHANNEL_PREFIX) {
          return localStorage.getItem(LAST_CHANNEL_PREFIX) || '';
        }
      } catch { /* ignore storage errors */ }
      return '';
    }

    function clearLastChannel(app) {
      try {
        localStorage.removeItem(lastChannelKey(app));
      } catch { /* ignore storage errors */ }
    }

    let restoreRevealTimer = null;
    function endRestoreGuard() {
      if (restoreRevealTimer) {
        clearTimeout(restoreRevealTimer);
        restoreRevealTimer = null;
      }
      document.documentElement.removeAttribute('data-nagi-restoring');
    }

    if (!hadBootDeepLink && hasAnySavedLastChannel()) {
      document.documentElement.setAttribute('data-nagi-restoring', '1');
      restoreRevealTimer = setTimeout(endRestoreGuard, 1200);
    }

    let lastChannelDone = false;
    function maybeRestoreLastChannel(app) {
      if (lastChannelDone) return true;
      if (!app || !app._channelsListGotResponse || !Array.isArray(app.channels)) {
        return false;
      }
      if (app.socket && !app.socket.connected) {
        return false;
      }
      lastChannelDone = true;
      if (hadBootDeepLink || app._inviteHandled || app._channelLinkHandled || app.currentChannel) {
        endRestoreGuard();
        return true;
      }
      const saved = readLastChannel(app);
      if (!saved) {
        endRestoreGuard();
        return true;
      }
      if (app.channels.some(c => c && c.code === saved)) {
        try {
          const p = app.switchChannel(saved);
          if (p && typeof p.finally === 'function') {
            p.finally(() => {
              endRestoreGuard();
              scheduleComposerResize();
            });
          } else {
            endRestoreGuard();
            scheduleComposerResize();
          }
        } catch {
          endRestoreGuard();
        }
      } else {
        clearLastChannel(app);
        endRestoreGuard();
      }
      return true;
    }

    window.addEventListener('pagehide', () => {
      const app = window.app;
      if (app && app.currentChannel) saveLastChannel(app, app.currentChannel);
    });

    function syncQuickStripVisibility() {
      const areaHidden = !messageArea || messageArea.style.display === 'none';
      const composerHidden = !messageInputArea || messageInputArea.style.display === 'none';
      const inputDisabled = !!messageInput?.disabled;
      if (quickStrip) {
        quickStrip.hidden = areaHidden || composerHidden || inputDisabled;
      }
      if (composerMascot) {
        composerMascot.hidden = areaHidden || composerHidden;
      }
      syncMainQuoteBarVisibility();
      if (!areaHidden && !composerHidden) {
        ensureComposerMascotOnTop();
        if (winterSnowEnabled && isNagiTheme()) resizeSnowCanvas();
        scheduleResponsiveLayout();
        scheduleComposerResize();
      }
    }

    [messageArea, messageInputArea].forEach(el => {
      if (!el) return;
      new MutationObserver(syncQuickStripVisibility).observe(el, {
        attributes: true, attributeFilter: ['style', 'hidden'],
      });
    });
    if (messageInput) {
      new MutationObserver(syncQuickStripVisibility).observe(messageInput, {
        attributes: true, attributeFilter: ['disabled'],
      });
    }

    // 8b. Full-Site Real-Time Profile DOM Sync (avatar / border / shape updates across all live messages)
    const SHAPE_CLASSES = ['avatar-circle', 'avatar-rounded', 'avatar-squircle', 'avatar-hex', 'avatar-diamond'];
    function resolveAvatarShapeClass(app, shape) {
      if (typeof app?._avatarShapeClass === 'function') return app._avatarShapeClass(shape);
      const clean = String(shape || 'circle').toLowerCase();
      return SHAPE_CLASSES.includes(`avatar-${clean}`) ? `avatar-${clean}` : 'avatar-circle';
    }

    function applyShapeClasses(el, shapeCls) {
      if (!el || !shapeCls) return;
      SHAPE_CLASSES.forEach(c => el.classList.remove(c));
      el.classList.add(shapeCls);
    }

    function syncUserProfileDOM(userId, patch) {
      if (userId === undefined || userId === null || !patch) return;
      const uid = String(userId);
      const app = window.app;
      const hasAvatar = Object.prototype.hasOwnProperty.call(patch, 'avatar');
      const hasBorder = Object.prototype.hasOwnProperty.call(patch, 'border');
      const hasShape = Object.prototype.hasOwnProperty.call(patch, 'avatarShape') && !!patch.avatarShape;
      const shapeCls = hasShape ? resolveAvatarShapeClass(app, patch.avatarShape) : '';

      const containers = [
        document.getElementById('messages'),
        document.getElementById('thread-messages'),
      ].filter(Boolean);

      for (const root of containers) {
        const rows = root.querySelectorAll(`[data-user-id="${CSS.escape(uid)}"]`);
        rows.forEach(el => {
          if (el.dataset.personaId) return; // Personas carry their own avatar

          if (el.classList.contains('message-compact')) {
            if (hasAvatar) {
              if (patch.avatar) el.dataset.avatar = patch.avatar;
              else delete el.dataset.avatar;
            }
            if (hasBorder) {
              if (patch.border) el.dataset.border = patch.border;
              else delete el.dataset.border;
              if (Array.isArray(patch.borderTransform)) el.dataset.borderTransform = JSON.stringify(patch.borderTransform);
              else delete el.dataset.borderTransform;
            }
            if (hasShape) el.dataset.avatarShape = patch.avatarShape;
            return;
          }

          const row = el.querySelector(':scope > .message-row') || el;
          let pfpHost = row.querySelector(':scope > .pfp-host');
          const holder = pfpHost || row;
          let avatarImg = holder.querySelector(':scope > img.message-avatar-img, :scope > img.thread-msg-avatar');
          const fallbackDiv = holder.querySelector(':scope > div.message-avatar, :scope > div.thread-msg-avatar');

          if (hasAvatar) {
            if (patch.avatar) {
              if (avatarImg) {
                avatarImg.src = patch.avatar;
                avatarImg.style.display = '';
                if (fallbackDiv) fallbackDiv.style.display = 'none';
              } else if (fallbackDiv) {
                avatarImg = document.createElement('img');
                const isThread = fallbackDiv.classList.contains('thread-msg-avatar');
                avatarImg.className = isThread
                  ? `thread-msg-avatar ${shapeCls || 'avatar-circle'}`
                  : `message-avatar message-avatar-img ${shapeCls || 'avatar-circle'}`;
                avatarImg.loading = 'lazy';
                avatarImg.alt = (fallbackDiv.textContent || '').trim();
                avatarImg.src = patch.avatar;
                fallbackDiv.parentNode.insertBefore(avatarImg, fallbackDiv);
                fallbackDiv.style.display = 'none';
              }
            } else {
              if (avatarImg) avatarImg.remove();
              avatarImg = null;
              if (fallbackDiv) fallbackDiv.style.display = '';
            }
          }

          if (hasShape) {
            if (avatarImg) applyShapeClasses(avatarImg, shapeCls);
            if (fallbackDiv) applyShapeClasses(fallbackDiv, shapeCls);
          }

          if (hasBorder) {
            if (patch.border) {
              if (!pfpHost && (avatarImg || fallbackDiv)) {
                pfpHost = document.createElement('span');
                pfpHost.className = 'pfp-host';
                const firstAv = avatarImg || fallbackDiv;
                firstAv.parentNode.insertBefore(pfpHost, firstAv);
                if (avatarImg) pfpHost.appendChild(avatarImg);
                if (fallbackDiv) pfpHost.appendChild(fallbackDiv);
              }
              if (pfpHost) {
                pfpHost.querySelectorAll(':scope > .pfp-border').forEach(b => b.remove());
                const marker = document.createElement('span');
                marker.className = 'pfp-border';
                marker.dataset.border = patch.border;
                marker.dataset.bt = JSON.stringify(Array.isArray(patch.borderTransform) ? patch.borderTransform : []);
                marker.dataset.animate = 'trigger';
                pfpHost.appendChild(marker);
                if (typeof app?._foldPfpBorder === 'function') {
                  app._foldPfpBorder(marker);
                }
                if (!marker.firstElementChild) {
                  const bImg = document.createElement('img');
                  bImg.className = 'pfp-border-img';
                  bImg.src = patch.border;
                  bImg.alt = '';
                  marker.appendChild(bImg);
                }
              }
            } else if (pfpHost) {
              pfpHost.querySelectorAll(':scope > .pfp-border').forEach(b => b.remove());
            }
          }
        });
      }

      if (app?.user && String(app.user.id) === uid) {
        if (hasAvatar) app.user.avatar = patch.avatar;
        if (hasBorder) {
          app.user.border = patch.border;
          app.user.borderTransform = Array.isArray(patch.borderTransform) ? patch.borderTransform : null;
        }
        if (hasShape) app.user.avatarShape = patch.avatarShape;
        app._renderUserBarAvatar?.();
      }
    }
    window.__nagiSyncUserProfileDOM = syncUserProfileDOM;

    // 8c. Live message stream entrance guard (prevents animating bulk channel history dumps)
    const messagesEl = document.getElementById('messages');
    let liveStreamTimer = null;
    function pauseThenEnableLiveStream(delayMs = 420) {
      if (!messagesEl) return;
      messagesEl.classList.remove('nagi-live-stream');
      if (liveStreamTimer) clearTimeout(liveStreamTimer);
      liveStreamTimer = setTimeout(() => {
        liveStreamTimer = null;
        messagesEl.classList.add('nagi-live-stream');
      }, delayMs);
    }
    pauseThenEnableLiveStream(900);

    // Dismiss focus-pinned overflow menu right after clicking an action or pressing Escape
    document.addEventListener('click', (e) => {
      const btn = e.target?.closest?.('.msg-toolbar-overflow button, .thread-msg-overflow button');
      if (!btn) return;
      setTimeout(() => {
        const ae = document.activeElement;
        if (ae && ae.closest?.('.msg-toolbar-more, .thread-msg-more') && typeof ae.blur === 'function') {
          ae.blur();
        }
      }, 0);
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const ae = document.activeElement;
      if (ae && ae.closest?.('.msg-toolbar-more, .thread-msg-more') && typeof ae.blur === 'function') {
        ae.blur();
      }
    });

    // Hook window.app methods once HavenApp finishes booting
    let hookedStickers = false;
    let hookedDrafts = false;
    let hookedSwitch = false;
    let hookedChannels = false;
    let hookedMigrate = false;
    let hookedQuotes = false;
    let hookedThreadQuotes = false;
    let hookedGifPicker = false;
    let hookedEmojiPicker = false;
    let hookedReactionPicker = false;
    let hookedFullReaction = false;
    let hookedStatusPicker = false;
    let hookedOnlineProfiles = false;
    const onlineProfileSig = new Map();

    function tryHookApp() {
      const app = window.app;
      if (!app) return false;
      loadSavedMainQuotes(app);
      if (!hookedGifPicker && typeof app._toggleGifPicker === 'function') {
        hookedGifPicker = true;
        const origGif = app._toggleGifPicker.bind(app);
        app._toggleGifPicker = function (target, anchor) {
          const picker = document.getElementById('gif-picker');
          const searchInput = document.getElementById('gif-search-input');
          const willOpen = !!picker && !(picker.style.display === 'flex' && app._gifTarget === target);
          if (isTouchMobileViewport() && willOpen) {
            dismissMobileKeyboard();
            const out = runWithoutFocus(searchInput, () => origGif(target, anchor));
            requestAnimationFrame(() => clampMobileComposerPicker(picker));
            return out;
          }
          return origGif(target, anchor);
        };
      }
      if (!hookedEmojiPicker && typeof app._toggleEmojiPicker === 'function') {
        hookedEmojiPicker = true;
        const origEmoji = app._toggleEmojiPicker.bind(app);
        app._toggleEmojiPicker = function (...args) {
          const picker = document.getElementById('emoji-picker');
          const willOpen = !!picker && picker.style.display !== 'flex';
          if (isTouchMobileViewport() && willOpen) {
            dismissMobileKeyboard();
            const searchInput = picker.querySelector('.emoji-search-input');
            const out = runWithoutFocus(searchInput, () => origEmoji(...args));
            if (document.activeElement?.classList?.contains('emoji-search-input')) {
              try { document.activeElement.blur(); } catch { /* ignore */ }
            }
            requestAnimationFrame(() => clampMobileComposerPicker(picker));
            return out;
          }
          return origEmoji(...args);
        };
      }
      if (!hookedReactionPicker && typeof app._showReactionPicker === 'function') {
        hookedReactionPicker = true;
        const origReactionPicker = app._showReactionPicker.bind(app);
        app._showReactionPicker = function (...args) {
          syncMobileDockOffset();
          return origReactionPicker(...args);
        };
      }
      if (!hookedFullReaction && typeof app._openFullReactionPicker === 'function') {
        hookedFullReaction = true;
        const origFullReaction = app._openFullReactionPicker.bind(app);
        app._openFullReactionPicker = function (...args) {
          if (isTouchMobileViewport()) dismissMobileKeyboard();
          syncMobileDockOffset();
          const out = origFullReaction(...args);
          if (isTouchMobileViewport() && document.activeElement?.closest?.('.reaction-full-picker')) {
            try { document.activeElement.blur(); } catch { /* ignore */ }
          }
          return out;
        };
      }
      if (!hookedStatusPicker && typeof app._toggleStatusPicker === 'function') {
        hookedStatusPicker = true;
        const origStatus = app._toggleStatusPicker.bind(app);
        app._toggleStatusPicker = function (opts) {
          const safeOpts = (isTouchMobileViewport() && opts && opts.focusCustom)
            ? { ...opts, focusCustom: false }
            : opts;
          const customInput = document.getElementById('status-text-input');
          const out = isTouchMobileViewport()
            ? runWithoutFocus(customInput, () => origStatus(safeOpts))
            : origStatus(safeOpts);
          const picker = document.getElementById('status-picker');
          if (picker) {
            observeStatusPicker(picker);
            if (picker.style.display && picker.style.display !== 'none') {
              if (isTouchMobileViewport() && document.activeElement?.id === 'status-text-input') {
                try { document.activeElement.blur(); } catch { /* ignore */ }
              }
              positionStatusPicker(picker);
              requestAnimationFrame(() => positionStatusPicker(picker));
            }
          }
          return out;
        };
      }
      if (!hookedStickers && typeof app._renderStickerList === 'function') {
        hookedStickers = true;
        const orig = app._renderStickerList.bind(app);
        app._renderStickerList = function (list) {
          const out = orig(list);
          renderQuickStrip(true);
          return out;
        };
      }
      if (!hookedDrafts && typeof app._draftRestore === 'function') {
        hookedDrafts = true;
        const origRestore = app._draftRestore.bind(app);
        app._draftRestore = function (code) {
          const out = origRestore(code);
          scheduleComposerResize();
          return out;
        };
      }
      if (!hookedQuotes && typeof app._quoteMessage === 'function' && typeof app._sendMessage === 'function') {
        hookedQuotes = true;
        app._quoteMessage = function (msgEl) {
          if (app._refuseSelfDestructing?.(msgEl)) return;
          const code = app.currentChannel;
          if (!code || !msgEl) return;
          const item = buildQuoteItem(app, msgEl, false);
          addPendingQuote('main', code, item);
          const input = document.getElementById('message-input');
          if (input) input.focus();
          syncMainQuoteBarVisibility();
        };
        const origSend = app._sendMessage.bind(app);
        app._sendMessage = async function (...args) {
          const code = app.currentChannel;
          const list = code ? (pendingQuotesMain.get(String(code)) || []) : [];
          const input = document.getElementById('message-input');
          const previewText = input?.value || '';
          if (!list.length || !input) {
            const res = await origSend(...args);
            if (res !== false && previewText.trim()) reactToSentText(previewText);
            return res;
          }
          const origTyped = input.value;
          const prefix = list.map(q => q.rawQuoteBlock).join('\n');
          const combined = origTyped.trim() ? `${prefix}${origTyped}` : prefix.trimEnd();
          const lastWithId = [...list].reverse().find(q => q.id > 0);
          const prevPending = app._pendingQuote;
          if (lastWithId) {
            app._pendingQuote = { id: lastWithId.id, code };
          }
          input.value = combined;
          let res;
          try {
            res = await origSend(...args);
          } catch (err) {
            if (app.currentChannel === code && input.value === combined) input.value = origTyped;
            app._pendingQuote = prevPending;
            scheduleComposerResize();
            throw err;
          }
          if (res === false || (app.currentChannel === code && input.value === combined)) {
            if (app.currentChannel === code && input.value === combined) input.value = origTyped;
            app._pendingQuote = prevPending;
            scheduleComposerResize();
            return res;
          }
          clearPendingQuotes('main', code);
          scheduleComposerResize();
          reactToSentText(origTyped);
          return res;
        };
      }
      if (!hookedThreadQuotes && typeof app._quoteThreadMessage === 'function' && typeof app._sendThreadMessage === 'function') {
        hookedThreadQuotes = true;
        app._quoteThreadMessage = function (msgEl) {
          const parentId = app._activeThreadParent;
          if (!parentId || !msgEl) return;
          const item = buildQuoteItem(app, msgEl, true);
          addPendingQuote('thread', parentId, item);
          document.getElementById('thread-input')?.focus();
        };
        const origSendThread = app._sendThreadMessage.bind(app);
        app._sendThreadMessage = function (...args) {
          const parentId = app._activeThreadParent;
          const list = parentId ? (pendingQuotesThread.get(String(parentId)) || []) : [];
          const input = document.getElementById('thread-input');
          if (!list.length || !input) {
            return origSendThread(...args);
          }
          const origTyped = input.value;
          const prefix = list.map(q => q.rawQuoteBlock).join('\n');
          const combined = origTyped.trim() ? `${prefix}${origTyped}` : prefix.trimEnd();
          input.value = combined;
          try {
            const res = origSendThread(...args);
            if (input.value === combined) {
              input.value = origTyped;
            } else {
              clearPendingQuotes('thread', parentId);
            }
            return res;
          } catch (err) {
            if (input.value === combined) input.value = origTyped;
            throw err;
          }
        };
        if (typeof app._openThread === 'function') {
          const origOpenThread = app._openThread.bind(app);
          app._openThread = function (...args) {
            const out = origOpenThread(...args);
            setTimeout(() => renderQuoteBar('thread', app._activeThreadParent), 0);
            return out;
          };
        }
      }
      if (!hookedOnlineProfiles && typeof app._renderOnlineUsers === 'function') {
        hookedOnlineProfiles = true;
        const origRenderOnline = app._renderOnlineUsers.bind(app);
        app._renderOnlineUsers = function (users, ...rest) {
          const out = origRenderOnline(users, ...rest);
          if (Array.isArray(users)) {
            for (const u of users) {
              if (!u || u.id === undefined || u.id === null) continue;
              const uid = String(u.id);
              const sig = `${u.avatar || ''}|${u.border || ''}|${u.avatarShape || ''}|${JSON.stringify(u.borderTransform || [])}`;
              const prev = onlineProfileSig.get(uid);
              onlineProfileSig.set(uid, sig);
              if (prev !== undefined && prev !== sig) {
                syncUserProfileDOM(u.id, {
                  avatar: u.avatar || null,
                  border: u.border || null,
                  borderTransform: Array.isArray(u.borderTransform) ? u.borderTransform : null,
                  avatarShape: u.avatarShape || 'circle',
                });
              }
            }
          }
          return out;
        };
      }
      if (!hookedSwitch && typeof app.switchChannel === 'function') {
        hookedSwitch = true;
        const origSwitch = app.switchChannel.bind(app);
        app.switchChannel = function (code, ...rest) {
          if (typeof code === 'string' && code) {
            saveLastChannel(app, code);
            endRestoreGuard();
          }
          pauseThenEnableLiveStream(500);
          dismissActiveCameo(true);
          const msgsContainer = document.getElementById('messages');
          const pulseChannelFade = () => {
            if (!msgsContainer || !isNagiTheme() || prefersReducedMotion()) return;
            msgsContainer.classList.remove('nagi-channel-fade');
            void msgsContainer.offsetWidth;
            msgsContainer.classList.add('nagi-channel-fade');
            if (msgsContainer._nagiFadeTimer) clearTimeout(msgsContainer._nagiFadeTimer);
            const clearFade = () => {
              if (msgsContainer._nagiFadeTimer) {
                clearTimeout(msgsContainer._nagiFadeTimer);
                msgsContainer._nagiFadeTimer = null;
              }
              msgsContainer.classList.remove('nagi-channel-fade');
            };
            msgsContainer.addEventListener('animationend', (ev) => {
              if (ev.target === msgsContainer && ev.animationName === 'nagi-channel-fade') clearFade();
            }, { once: true });
            msgsContainer._nagiFadeTimer = setTimeout(clearFade, 280);
          };
          const out = origSwitch(code, ...rest);
          syncMainQuoteBarVisibility();
          ensureComposerMascotOnTop();
          scheduleResponsiveLayout();
          scheduleComposerResize();
          if (out && typeof out.then === 'function') {
            out.then(() => {
              if (app.currentChannel) saveLastChannel(app, app.currentChannel);
              syncMainQuoteBarVisibility();
              ensureComposerMascotOnTop();
              scheduleResponsiveLayout();
              scheduleComposerResize();
              pulseChannelFade();
              pauseThenEnableLiveStream(360);
            }, () => {});
          } else {
            pulseChannelFade();
          }
          return out;
        };
      }
      if (!hookedChannels && typeof app._renderChannels === 'function') {
        hookedChannels = true;
        const origRender = app._renderChannels.bind(app);
        app._renderChannels = function (...args) {
          const out = origRender(...args);
          syncDmPaneDefault();
          if (!lastChannelDone && app._channelsListGotResponse) {
            // Defer one tick so Haven's own ?invite / ?channel deep-link handlers run first
            setTimeout(() => maybeRestoreLastChannel(app), 0);
          }
          return out;
        };
      }
      if (!hookedMigrate && typeof app._migrateChannelCodeState === 'function') {
        hookedMigrate = true;
        const origMigrate = app._migrateChannelCodeState.bind(app);
        app._migrateChannelCodeState = function (oldCode, newCode) {
          const out = origMigrate(oldCode, newCode);
          if (oldCode && newCode && readLastChannel(app) === oldCode) {
            saveLastChannel(app, newCode);
          }
          if (oldCode && newCode && pendingQuotesMain.has(oldCode)) {
            pendingQuotesMain.set(newCode, pendingQuotesMain.get(oldCode));
            pendingQuotesMain.delete(oldCode);
            persistMainQuotes(app);
          }
          return out;
        };
      }

      if (!lastChannelDone && app._channelsListGotResponse) {
        setTimeout(() => maybeRestoreLastChannel(app), 0);
      }

      const gotStickers = Array.isArray(app.stickers) && app.stickers.length > 0;
      if (gotStickers) {
        renderQuickStrip(false);
      }
      return hookedStickers && gotStickers && hookedDrafts && hookedQuotes && hookedThreadQuotes
        && hookedSwitch && hookedChannels && hookedMigrate && hookedGifPicker && hookedEmojiPicker
        && hookedReactionPicker && hookedFullReaction && hookedStatusPicker && hookedOnlineProfiles
        && lastChannelDone;
    }

    let polls = 0;
    const pollTimer = setInterval(() => {
      polls += 1;
      if (tryHookApp() || polls >= 120) {
        clearInterval(pollTimer);
        if (!lastChannelDone) endRestoreGuard();
      }
    }, 100);
    tryHookApp();

    function syncAllApp() {
      syncMetaThemeColor();
      syncChromeIcons();
      syncWelcomeHeading();
      syncUserStatusRow();
      syncSidebarFooter();
      syncDmPaneDefault();
      syncWinterSnow();
      syncRailState();
      syncMobileSettingsNav(false);
      syncVoiceCard();
      syncVoiceDynamicIcons();
      syncOnlineCount();
      renderQuickStrip(false);
      ensureComposerMascotOnTop();
      syncComposerMascotTheme();
      syncQuickStripVisibility();
      syncMainQuoteBarVisibility();
      syncResponsiveLayout();
      syncComposerHeight();
      syncMobileDockOffset();
    }

    syncAllApp();
    setTimeout(syncAllApp, 200);
    setTimeout(syncAllApp, 800);

    document.addEventListener('haven:theme-applied', syncAllApp);
    new MutationObserver(syncAllApp).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'lang'],
    });
  }

  function boot() {
    sanitizeDocTitle();
    const page = document.body?.dataset?.havenPage || '';
    if (page === 'auth') initAuthPage();
    else if (page === 'app') initAppPage();
    else syncMetaThemeColor();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
