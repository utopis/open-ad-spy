(() => {
  const BTN_ID = 'open-ad-spy-floating-btn';

  function extractPageInfo() {
    const url = new URL(window.location.href);
    let pageId = url.searchParams.get('view_all_page_id') || '';
    if (!pageId) {
      const match = document.body.innerHTML.match(/view_all_page_id=(\d{6,20})/);
      if (match) pageId = match[1];
    }
    const rawTitle = (document.title || '').replace(/\s*[-|]\s*Ad Library.*$/i, '').replace(/Ad Library/i, '').trim();
    const brandName = rawTitle || (pageId ? `Brand ${pageId}` : '');
    return { pageId, brandName };
  }

  function injectButton() {
    if (document.getElementById(BTN_ID)) return;
    const btn = document.createElement('button');
    btn.id = BTN_ID;
    btn.type = 'button';
    btn.innerHTML = '<span style="display:inline-block;width:8px;height:8px;border-radius:99px;background:#34d399;box-shadow:0 0 8px #34d399;"></span><span>Track in Open Ad Spy</span>';
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '22px',
      right: '22px',
      zIndex: '999999',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '11px 16px',
      borderRadius: '999px',
      border: '1px solid rgba(16,185,129,0.45)',
      background: 'linear-gradient(135deg, #0b0d12, #141923)',
      color: '#f3f5f8',
      fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      fontSize: '13px',
      fontWeight: '600',
      cursor: 'pointer',
      boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
    });

    btn.addEventListener('click', () => {
      const { pageId, brandName } = extractPageInfo();
      chrome.storage.sync.get({ appUrl: 'http://localhost:8765' }, ({ appUrl }) => {
        const base = String(appUrl || 'http://localhost:8765').replace(/\/+$/, '');
        if (pageId) {
          navigator.clipboard?.writeText(pageId).catch(() => {});
          const target = `${base}/admin?quick_page_id=${encodeURIComponent(pageId)}&quick_brand=${encodeURIComponent(brandName)}`;
          window.open(target, '_blank', 'noopener');
        } else {
          window.open(`${base}/admin`, '_blank', 'noopener');
        }
      });
    });

    document.body.appendChild(btn);
  }

  injectButton();
  const obs = new MutationObserver(() => injectButton());
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
