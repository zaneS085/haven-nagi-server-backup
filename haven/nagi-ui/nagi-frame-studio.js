/**
 * Nagi Pond — Avatar Frame Studio Host & Full-Site Sync Bridge
 *
 * Hosts the faithful LectorLector/pride-frame studio (adapted for modal layout
 * and synced with Nagi Pond's 4 themes) inside a same-origin iframe, and
 * bridges one-click Apply as Frame / Bake as Avatar / Remove Frame actions to
 * Haven's profile APIs + Socket.IO + real-time DOM sync.
 */

const FRAME_STUDIO_URL = '/nagi/pride-frame.html';

function isZh() {
  const lang = document.documentElement.lang || localStorage.getItem('haven_language') || '';
  return /^zh/i.test(lang);
}

const L = (zh, en) => (isZh() ? zh : en);

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') || 'nagi-moss';
}

function dataUrlToPngBlob(dataUrl) {
  const parts = String(dataUrl || '').split(',');
  if (parts.length < 2) throw new Error('Invalid PNG payload');
  const bin = atob(parts[1]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: 'image/png' });
}

function mapStudioShapeToHaven(shape) {
  if (shape === 'rounded') return 'rounded';
  if (shape === 'square') return 'squircle';
  return 'circle';
}

async function syncHavenShape(app, studioShape) {
  const target = mapStudioShapeToHaven(studioShape);
  if (!app?.token || app.user?.avatarShape === target) return target;
  const resp = await fetch('/api/set-avatar-shape', {
    method: 'POST',
    headers: { Authorization: `Bearer ${app.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ shape: target }),
  });
  if (resp.ok) {
    app._avatarShape = target;
    app._pendingAvatarShape = target;
    app.user.avatarShape = target;
    try {
      localStorage.setItem('haven_avatar_shape', target);
      localStorage.setItem('haven_user', JSON.stringify(app.user));
    } catch { /* ignore */ }
    app.socket?.emit('set-avatar-shape', { shape: target });
  }
  return target;
}

async function uploadBorderAndSync(dataUrl, studioShape) {
  const app = window.app;
  if (!app?.token || !app?.user) throw new Error(L('请先登录后再套用', 'Please log in first'));
  const blob = dataUrlToPngBlob(dataUrl);
  const fd = new FormData();
  fd.append('border', new File([blob], 'pride-frame.png', { type: 'image/png' }));
  const resp = await fetch('/api/upload-border', {
    method: 'POST',
    headers: { Authorization: `Bearer ${app.token}` },
    body: fd,
  });
  const data = await resp.json();
  if (!resp.ok) throw new Error(data.error || L('上传头像框失败', 'Border upload failed'));

  const shape = await syncHavenShape(app, studioShape);
  app.user.border = data.url;
  app.user.borderTransform = null;
  try { localStorage.setItem('haven_user', JSON.stringify(app.user)); } catch { /* ignore */ }
  app.socket?.emit('set-border', { url: data.url });
  app.socket?.emit('set-border-transform', { transform: [] });
  app._renderUserBarAvatar?.();
  app._updateBorderPreview?.();
  window.__nagiSyncUserProfileDOM?.(app.user.id, {
    border: data.url,
    borderTransform: null,
    avatarShape: shape,
  });
  app._showToast?.(L('头像框已套用并全站同步！', 'Avatar frame applied & synced!'), 'success');
  return data.url;
}

async function uploadAvatarAndSync(dataUrl, studioShape, dominantColor) {
  const app = window.app;
  if (!app?.token || !app?.user) throw new Error(L('请先登录后再套用', 'Please log in first'));
  const blob = dataUrlToPngBlob(dataUrl);
  const avatarColor = /^#[0-9a-f]{6}$/i.test(dominantColor || '') ? dominantColor : '#1D6E49';
  const fd = new FormData();
  fd.append('avatar', new File([blob], 'pride-avatar.png', { type: 'image/png' }));
  fd.append('avatarColor', avatarColor);
  const resp = await fetch('/api/upload-avatar', {
    method: 'POST',
    headers: { Authorization: `Bearer ${app.token}` },
    body: fd,
  });
  const data = await resp.json();
  if (!resp.ok) throw new Error(data.error || L('上传头像失败', 'Avatar upload failed'));

  // Clear existing border overlay so the newly baked avatar isn't double-framed
  if (app.user.border) {
    await fetch('/api/remove-border', {
      method: 'POST',
      headers: { Authorization: `Bearer ${app.token}`, 'Content-Type': 'application/json' },
    }).catch(() => {});
    app.user.border = null;
    app.user.borderTransform = null;
    app.socket?.emit('set-border', { url: '' });
  }

  const shape = await syncHavenShape(app, studioShape);
  app.user.avatar = data.url;
  app.user.avatarColor = avatarColor;
  try { localStorage.setItem('haven_user', JSON.stringify(app.user)); } catch { /* ignore */ }
  app.socket?.emit('set-avatar', { url: data.url });
  app._renderUserBarAvatar?.();
  app._updateAvatarPreview?.();
  app._updateBorderPreview?.();
  window.__nagiSyncUserProfileDOM?.(app.user.id, {
    avatar: data.url,
    border: null,
    borderTransform: null,
    avatarShape: shape,
  });
  app._showToast?.(L('合成头像已保存并全站同步！', 'Framed avatar saved & synced!'), 'success');
  return data.url;
}

async function removeBorderAndSync() {
  const app = window.app;
  if (!app?.token || !app?.user) throw new Error(L('请先登录后操作', 'Please log in first'));
  const resp = await fetch('/api/remove-border', {
    method: 'POST',
    headers: { Authorization: `Bearer ${app.token}`, 'Content-Type': 'application/json' },
  });
  if (!resp.ok) throw new Error(L('卸下头像框失败', 'Failed to remove frame'));
  app.user.border = null;
  app.user.borderTransform = null;
  try { localStorage.setItem('haven_user', JSON.stringify(app.user)); } catch { /* ignore */ }
  app.socket?.emit('set-border', { url: '' });
  app._renderUserBarAvatar?.();
  app._updateBorderPreview?.();
  window.__nagiSyncUserProfileDOM?.(app.user.id, { border: null, borderTransform: null });
  app._showToast?.(L('已卸下当前头像框', 'Avatar frame removed'), 'info');
}

// ── Modal Host & postMessage Controller ─────────────────────────────────────
let modalEl = null;
let iframeEl = null;
let loaderEl = null;
let iframeReady = false;
let themeObserver = null;

function postToStudio(payload) {
  if (!iframeEl?.contentWindow) return;
  try {
    iframeEl.contentWindow.postMessage(payload, location.origin);
  } catch { /* ignore */ }
}

function sendInitState() {
  const user = window.app?.user || {};
  const rawLang = document.documentElement.lang || localStorage.getItem('haven_language') || '';
  postToStudio({
    type: 'nagi:init',
    theme: currentTheme(),
    lang: rawLang || (isZh() ? 'zh-CN' : 'en'),
    avatarUrl: user.avatar || '',
    avatarShape: user.avatarShape || 'circle',
    hasBorder: Boolean(user.border),
  });
}

function buildModalOnce() {
  if (modalEl) return;

  modalEl = document.createElement('div');
  modalEl.id = 'nagi-frame-studio-modal';
  modalEl.className = 'nfs-overlay';
  modalEl.style.display = 'none';
  modalEl.setAttribute('role', 'dialog');
  modalEl.setAttribute('aria-modal', 'true');
  modalEl.setAttribute('aria-label', L('头像框生成器', 'Avatar Frame Studio'));

  const box = document.createElement('div');
  box.className = 'nfs-modal';

  loaderEl = document.createElement('div');
  loaderEl.className = 'nfs-loader';
  loaderEl.innerHTML = `<span class="nfs-spinner" aria-hidden="true"></span><span>${L('正在打开头像框工作室…', 'Loading Frame Studio…')}</span>`;

  iframeEl = document.createElement('iframe');
  iframeEl.className = 'nfs-iframe';
  iframeEl.src = FRAME_STUDIO_URL;
  iframeEl.title = L('头像框生成器', 'Avatar Frame Studio');
  iframeEl.setAttribute('loading', 'eager');

  iframeEl.addEventListener('load', () => {
    loaderEl.classList.add('is-hidden');
    if (iframeReady) sendInitState();
  });

  box.append(loaderEl, iframeEl);
  modalEl.appendChild(box);
  document.body.appendChild(modalEl);

  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeFrameStudio();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl && modalEl.style.display !== 'none') {
      closeFrameStudio();
    }
  });

  // Live theme sync whenever user switches Pond theme in Haven
  themeObserver = new MutationObserver(() => {
    if (iframeReady) postToStudio({ type: 'nagi:theme', theme: currentTheme() });
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  window.addEventListener('message', async (e) => {
    if (e.origin !== location.origin || !iframeEl || e.source !== iframeEl.contentWindow) return;
    const msg = e.data;
    if (!msg || typeof msg !== 'object') return;

    if (msg.type === 'pf:ready') {
      iframeReady = true;
      loaderEl?.classList.add('is-hidden');
      sendInitState();
      return;
    }

    if (msg.type === 'pf:close') {
      closeFrameStudio();
      return;
    }

    if (msg.type === 'pf:apply-border') {
      try {
        await uploadBorderAndSync(msg.dataUrl, msg.shape);
        postToStudio({
          type: 'nagi:result',
          reqId: msg.reqId,
          ok: true,
          hasBorder: true,
          message: L('已套用為頭像框並全站同步', 'Applied as avatar frame & synced!'),
        });
      } catch (err) {
        postToStudio({
          type: 'nagi:result',
          reqId: msg.reqId,
          ok: false,
          message: err?.message || L('套用頭像框失敗', 'Failed to apply frame'),
        });
      }
      return;
    }

    if (msg.type === 'pf:apply-avatar') {
      try {
        const newUrl = await uploadAvatarAndSync(msg.dataUrl, msg.shape, msg.dominantColor);
        postToStudio({
          type: 'nagi:result',
          reqId: msg.reqId,
          ok: true,
          hasBorder: false,
          avatarUrl: newUrl,
          message: L('合成頭像已儲存並全站同步', 'Framed avatar saved & synced!'),
        });
      } catch (err) {
        postToStudio({
          type: 'nagi:result',
          reqId: msg.reqId,
          ok: false,
          message: err?.message || L('儲存頭像失敗', 'Failed to save avatar'),
        });
      }
      return;
    }

    if (msg.type === 'pf:remove-border') {
      try {
        await removeBorderAndSync();
        postToStudio({
          type: 'nagi:result',
          reqId: msg.reqId,
          ok: true,
          hasBorder: false,
          message: L('已卸下目前頭像框', 'Avatar frame removed'),
        });
      } catch (err) {
        postToStudio({
          type: 'nagi:result',
          reqId: msg.reqId,
          ok: false,
          message: err?.message || L('卸下頭像框失敗', 'Failed to remove frame'),
        });
      }
    }
  });
}

export function openFrameStudio() {
  buildModalOnce();
  modalEl.style.display = 'flex';
  requestAnimationFrame(() => modalEl.classList.add('is-open'));
  if (iframeReady) sendInitState();
}

export function closeFrameStudio() {
  if (!modalEl) return;
  modalEl.classList.remove('is-open');
  modalEl.style.display = 'none';
}
