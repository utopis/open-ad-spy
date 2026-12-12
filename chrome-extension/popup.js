const appUrlInput = document.getElementById('appUrl');
const detectStatus = document.getElementById('detectStatus');
const trackBtn = document.getElementById('trackBtn');
const openBtn = document.getElementById('openBtn');

let detectedPageId = '';
let detectedBrand = '';

chrome.storage.sync.get({ appUrl: 'http://localhost:8765' }, ({ appUrl }) => {
  appUrlInput.value = appUrl;
});

appUrlInput.addEventListener('change', () => {
  const cleaned = appUrlInput.value.trim().replace(/\/+$/, '') || 'http://localhost:8765';
  appUrlInput.value = cleaned;
  chrome.storage.sync.set({ appUrl: cleaned });
});

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  if (!tab?.url) return;
  try {
    const parsed = new URL(tab.url);
    const pid = parsed.searchParams.get('view_all_page_id') || '';
    if (parsed.hostname.includes('facebook.com') && parsed.pathname.includes('/ads/library') && pid) {
      detectedPageId = pid;
      detectedBrand = (tab.title || '').replace(/\s*[-|]\s*Ad Library.*$/i, '').replace(/Ad Library/i, '').trim() || `Brand ${pid}`;
      detectStatus.innerHTML = `Detected Page ID: <strong>${pid}</strong><br/>Ready to track in 1 click.`;
    }
  } catch {}
});

trackBtn.addEventListener('click', () => {
  const base = (appUrlInput.value.trim() || 'http://localhost:8765').replace(/\/+$/, '');
  const url = detectedPageId
    ? `${base}/admin?quick_page_id=${encodeURIComponent(detectedPageId)}&quick_brand=${encodeURIComponent(detectedBrand)}`
    : `${base}/admin`;
  chrome.tabs.create({ url });
});

openBtn.addEventListener('click', () => {
  const base = (appUrlInput.value.trim() || 'http://localhost:8765').replace(/\/+$/, '');
  chrome.tabs.create({ url: base });
});
