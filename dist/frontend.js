export function setup(ctx) {
  const STYLE_ID = 'canvas-lite-mobile-css';
  document.getElementById(STYLE_ID)?.remove();

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    /* =========================================================
       CANVAS LITE (MOBILE) — Pure CSS UI Overhaul
       Zero JS loops • Zero blur • Mobile-first performance
       ========================================================= */

    /* 1. Soften Global Theme Radius Variables */
    :root, body {
      --radius: 10px !important;
      --radius-sm: 6px !important;
      --radius-md: 10px !important;
      --radius-lg: 14px !important;
      --radius-full: 9999px !important;
    }

    /* 2. Performance First (Kill GPU Blur & Typing Reflow Lag) */
    *:not(#ld-profiler-root):not(#ld-profiler-root *),
    *:not(#ld-profiler-root):not(#ld-profiler-root *)::before,
    *:not(#ld-profiler-root):not(#ld-profiler-root *)::after {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      box-shadow: none !important;
      text-shadow: none !important;
    }

    [class*="message-list"],
    [class*="chat-messages"],
    [class*="chat-container"] {
      contain: layout style;
    }

    [class*="message-item"],
    [class*="chat-message"],
    article {
      content-visibility: auto;
      contain-intrinsic-size: 1px 140px;
    }

    /* 3. Cleaner Top Navigation Bar (No Boxy Active Borders / All-Caps) */
    header,
    nav,
    [class*="topbar"],
    [class*="drawer-bar"],
    [class*="nav-bar"] {
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
    }

    header button,
    nav button,
    [class*="topbar"] button,
    [class*="drawer-bar"] button {
      border: none !important;
      background: transparent !important;
      border-radius: 8px !important;
      text-transform: capitalize !important;
      letter-spacing: 0 !important;
      font-weight: 400 !important;
    }

    header button:active,
    nav button:active,
    [class*="topbar"] button:active {
      background: rgba(255, 255, 255, 0.08) !important;
    }

    /* 4. Soft Rounded Cards, Panels, Inputs & Buttons */
    input:not([type="checkbox"]):not([type="radio"]),
    select,
    textarea,
    [contenteditable="true"] {
      border-radius: 8px !important;
      border-color: rgba(255, 255, 255, 0.14) !important;
    }

    button:not(header button):not(nav button):not([role="switch"]) {
      border-radius: 8px !important;
    }

    [class*="card"],
    [class*="panel"],
    [class*="section"],
    [class*="extension-item"],
    [class*="drawer-content"],
    [class*="modal"],
    [role="dialog"] {
      border-radius: 12px !important;
      border-color: rgba(255, 255, 255, 0.1) !important;
    }

    /* 5. Pill-Shaped Filter Tabs (All / Sidebar / Widget / Dock) */
    main [role="tab"],
    [class*="filter"] button,
    [class*="pill"] button,
    [class*="chip"] {
      border-radius: 9999px !important;
      padding-left: 12px !important;
      padding-right: 12px !important;
    }

    /* 6. Rounded Pill Toggle Switches */
    [role="switch"],
    [role="switch"] > *,
    [class*="toggle"],
    [class*="switch"] {
      border-radius: 9999px !important;
    }

    /* 7. Clean Modern Headings (Soften Gothic/Ornate Arcanum Headers) */
    h1, h2, h3,
    [class*="drawer-title"],
    [class*="panel-title"] {
      font-family: Georgia, "Times New Roman", serif !important;
      letter-spacing: -0.01em !important;
      text-transform: none !important;
    }

    /* 8. Compact Mobile Chat Spacing */
    main,
    [class*="chat-container"] {
      padding-left: 8px !important;
      padding-right: 8px !important;
    }

    textarea,
    [contenteditable="true"] {
      line-height: 1.45 !important;
    }
  `;

  document.head.appendChild(style);

  return () => {
    document.getElementById(STYLE_ID)?.remove();
    ctx?.dom?.cleanup?.();
  };
}
