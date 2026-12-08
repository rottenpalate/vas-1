export function setup(ctx) {
  const ROOT_ID = 'cl-mobile-root';
  const STYLE_ID = 'cl-mobile-styles';
  const STORAGE_KEY = 'canvas_lite_mobile_cfg_v1';

  // Clean up any previous mount
  document.getElementById(ROOT_ID)?.remove();
  document.getElementById(STYLE_ID)?.remove();

  // --- Config (persisted in localStorage) ---
  const defaultCfg = {
    taskbar: true,
    collapsed: false,
    sleekChat: true,
    cleanChrome: true,
    mobileBoost: true,
  };

  let cfg = { ...defaultCfg };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    cfg = { ...defaultCfg, ...saved };
  } catch {}

  const saveCfg = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch {}
  };

  // --- Pure CSS Styles (zero backdrop-filter, zero heavy shadows) ---
  const styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  styleEl.textContent = `
    /* === Canvas Lite Taskbar & Modal === */
    #${ROOT_ID} {
      position: fixed;
      top: 6px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2147483630;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 12px;
      color: #e6e8ef;
      max-width: calc(100vw - 16px);
      user-select: none;
      -webkit-user-select: none;
    }
    #${ROOT_ID} * { box-sizing: border-box; }

    #cl-bar {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 6px;
      background: rgba(15, 17, 23, 0.94);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 999px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    #cl-bar::-webkit-scrollbar { display: none; }

    .cl-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: 28px;
      padding: 0 9px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.06);
      color: #e6e8ef;
      font-size: 11px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      flex-shrink: 0;
    }
    .cl-btn:active { background: rgba(255, 255, 255, 0.18); }
    .cl-btn.icon-only { padding: 0 8px; }

    #cl-modal {
      position: fixed;
      top: 46px;
      left: 50%;
      transform: translateX(-50%);
      width: min(300px, calc(100vw - 24px));
      background: rgba(15, 17, 23, 0.98);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 12px;
      padding: 12px;
      display: none;
      flex-direction: column;
      gap: 10px;
    }
    #cl-modal.open { display: flex; }

    .cl-modal-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 700;
      font-size: 12px;
      padding-bottom: 6px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .cl-toggle-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      cursor: pointer;
    }
    .cl-toggle-label { font-size: 12px; color: #e6e8ef; }
    .cl-toggle-sub { font-size: 10px; color: #9ca3af; }
    .cl-toast {
      position: fixed;
      top: 46px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 17, 23, 0.96);
      border: 1px solid rgba(255, 255, 255, 0.18);
      color: #e6e8ef;
      padding: 5px 10px;
      border-radius: 8px;
      font-size: 11px;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.15s ease;
    }
    .cl-toast.show { opacity: 1; }

    /* === MODULE 1: Sleeker Mobile Chat & Composer === */
    body.cl-sleek main,
    body.cl-sleek [class*="chat-container"],
    body.cl-sleek [class*="message-list"] {
      padding-left: 8px !important;
      padding-right: 8px !important;
    }
    body.cl-sleek [class*="message"] {
      border-radius: 10px !important;
      margin-bottom: 6px !important;
    }
    body.cl-sleek textarea,
    body.cl-sleek [contenteditable="true"] {
      border-radius: 12px !important;
      line-height: 1.4 !important;
    }

    /* === MODULE 2: Cleaner Chrome (More Screen Space) === */
    body.cl-clean header,
    body.cl-clean [class*="topbar"],
    body.cl-clean [class*="header"] {
      min-height: 40px !important;
      padding-top: 4px !important;
      padding-bottom: 4px !important;
    }
    body.cl-clean footer,
    body.cl-clean [class*="composer"],
    body.cl-clean [class*="input-bar"] {
      padding-top: 6px !important;
      padding-bottom: 6px !important;
    }

    /* === MODULE 3: Mobile Typing Boost (Anti-Reflow) === */
    body.cl-boost *:not(#${ROOT_ID}):not(#${ROOT_ID} *) {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    body.cl-boost [class*="message-list"],
    body.cl-boost [class*="chat-messages"],
    body.cl-boost [class*="scroll"] {
      contain: layout style;
    }
    body.cl-boost [class*="message-item"],
    body.cl-boost [class*="chat-message"],
    body.cl-boost article {
      content-visibility: auto;
      contain-intrinsic-size: 1px 140px;
    }
  `;
  document.head.appendChild(styleEl);

  // --- Apply Body Classes ---
  function applyClasses() {
    document.body.classList.toggle('cl-sleek', !!cfg.sleekChat);
    document.body.classList.toggle('cl-clean', !!cfg.cleanChrome);
    document.body.classList.toggle('cl-boost', !!cfg.mobileBoost);
  }

  // --- Resilient Native Button Trigger (Zero Framework Overhead) ---
  function triggerNativeButton(keywords) {
    const buttons = document.querySelectorAll('button, [role="button"]');
    for (const btn of buttons) {
      if (btn.closest(`#${ROOT_ID}`)) continue;
      const haystack = [
        btn.getAttribute('aria-label'),
        btn.getAttribute('title'),
        btn.getAttribute('data-testid'),
        btn.textContent,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      if (keywords.some((kw) => haystack.includes(kw))) {
        btn.click();
        return true;
      }
    }
    return false;
  }

  // --- Root DOM ---
  const root = document.createElement('div');
  root.id = ROOT_ID;
  root.innerHTML = `
    <div id="cl-bar"></div>
    <div id="cl-modal">
      <div class="cl-modal-head">
        <span>Canvas Lite (Mobile)</span>
        <button class="cl-btn icon-only" id="cl-modal-close">✕</button>
      </div>
      <label class="cl-toggle-row">
        <div>
          <div class="cl-toggle-label">Sleek Chat & Composer</div>
          <div class="cl-toggle-sub">Tighter padding & cleaner bubbles</div>
        </div>
        <input type="checkbox" id="cl-opt-sleek" />
      </label>
      <label class="cl-toggle-row">
        <div>
          <div class="cl-toggle-label">Cleaner Chrome</div>
          <div class="cl-toggle-sub">Compact headers & input bar</div>
        </div>
        <input type="checkbox" id="cl-opt-clean" />
      </label>
      <label class="cl-toggle-row">
        <div>
          <div class="cl-toggle-label">Mobile Typing Boost</div>
          <div class="cl-toggle-sub">Kills blur + isolates chat reflows</div>
        </div>
        <input type="checkbox" id="cl-opt-boost" />
      </label>
    </div>
    <div class="cl-toast" id="cl-toast"></div>
  `;
  document.body.appendChild(root);

  const barEl = root.querySelector('#cl-bar');
  const modalEl = root.querySelector('#cl-modal');
  const toastEl = root.querySelector('#cl-toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1400);
  }

  // --- Quick Actions ---
  const actions = [
    { label: 'Chats', icon: '💬', match: ['chat', 'history', 'conversations', 'sidebar', 'menu'] },
    { label: 'New', icon: '✨', match: ['new chat', 'start new', 'create chat'] },
    { label: 'Persona', icon: '👤', match: ['persona', 'user profile', 'identity'] },
    { label: 'Settings', icon: '⚙️', match: ['settings', 'preset', 'config', 'parameters'] },
  ];

  function renderBar() {
    if (cfg.collapsed) {
      barEl.innerHTML = `<button class="cl-btn icon-only" id="cl-expand" title="Expand Canvas Lite">⚡</button>`;
      barEl.querySelector('#cl-expand').addEventListener('click', () => {
        cfg.collapsed = false;
        saveCfg();
        renderBar();
      });
      return;
    }

    barEl.innerHTML = `
      <button class="cl-btn icon-only" id="cl-collapse" title="Collapse bar">‹</button>
      ${actions
        .map(
          (a, idx) =>
            `<button class="cl-btn" data-action="${idx}">${a.icon} ${a.label}</button>`
        )
        .join('')}
      <button class="cl-btn icon-only" id="cl-open-modal" title="Canvas Lite Settings">⚡</button>
    `;

    barEl.querySelector('#cl-collapse').addEventListener('click', () => {
      cfg.collapsed = true;
      modalEl.classList.remove('open');
      saveCfg();
      renderBar();
    });

    barEl.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = actions[Number(btn.dataset.action)];
        const ok = triggerNativeButton(action.match);
        if (!ok) showToast(`Couldn't find "${action.label}" button on this screen`);
      });
    });

    barEl.querySelector('#cl-open-modal').addEventListener('click', () => {
      modalEl.classList.toggle('open');
    });
  }

  // --- Settings Modal Wiring ---
  const optSleek = root.querySelector('#cl-opt-sleek');
  const optClean = root.querySelector('#cl-opt-clean');
  const optBoost = root.querySelector('#cl-opt-boost');

  optSleek.checked = cfg.sleekChat;
  optClean.checked = cfg.cleanChrome;
  optBoost.checked = cfg.mobileBoost;

  const bindToggle = (el, key) => {
    el.addEventListener('change', () => {
      cfg[key] = el.checked;
      saveCfg();
      applyClasses();
    });
  };
  bindToggle(optSleek, 'sleekChat');
  bindToggle(optClean, 'cleanChrome');
  bindToggle(optBoost, 'mobileBoost');

  root.querySelector('#cl-modal-close').addEventListener('click', () => {
    modalEl.classList.remove('open');
  });

  applyClasses();
  renderBar();

  // --- Cleanup ---
  return () => {
    clearTimeout(toastTimer);
    document.body.classList.remove('cl-sleek', 'cl-clean', 'cl-boost');
    document.getElementById(ROOT_ID)?.remove();
    document.getElementById(STYLE_ID)?.remove();
    ctx?.dom?.cleanup?.();
  };
}
