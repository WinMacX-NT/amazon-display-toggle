(() => {
  'use strict';
  let enabled = false;
  let revision = 0;
  function update() {
    const path = location.pathname;
    const homePage = /^\/(?:ref=[^/]*)?$/.test(path);
    const productPage = /^\/(?:[^/]+\/)?dp\/[a-z0-9]{10}(?:\/|$)/i.test(path) ||
      /^\/gp\/product\/[a-z0-9]{10}(?:\/|$)/i.test(path);
    const checkout = /(?:checkout|payment|payments|billing|cpe|buy|purchase)/i.test(path);
    document.documentElement?.classList.toggle('adt-enabled', enabled && (homePage || productPage) && !checkout);
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.enabled) return;
    revision++;
    enabled = changes.enabled.newValue === true;
    update();
  });
  const initialRevision = revision;
  chrome.storage.local.get({ enabled: true }).then((settings) => {
    if (revision === initialRevision) {
      enabled = settings.enabled === true;
      update();
    }
  }).catch(() => {});
  document.addEventListener('DOMContentLoaded', update, { once: true });
  window.addEventListener('popstate', update);
  window.addEventListener('pageshow', update);
  if (window.navigation) window.navigation.addEventListener('currententrychange', update);
})();
