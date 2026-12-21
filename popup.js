(() => {
  'use strict';
  const button = document.getElementById('toggle');
  const status = document.getElementById('status');
  let enabled = false;
  function render(value) {
    enabled = value === true;
    button.setAttribute('aria-checked', String(enabled));
    button.textContent = enabled ? 'ON' : 'OFF';
    status.textContent = enabled ? '指定要素を非表示にしています' : '通常表示です';
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.enabled) render(changes.enabled.newValue);
  });
  chrome.storage.local.get({ enabled: true }).then((settings) => {
    render(settings.enabled);
    button.disabled = false;
  }).catch(() => { status.textContent = '設定を読み込めませんでした'; });
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      await chrome.storage.local.set({ enabled: !enabled });
    } catch {
      status.textContent = '設定を保存できませんでした';
    } finally {
      button.disabled = false;
    }
  });
})();
