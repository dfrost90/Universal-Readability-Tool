function applyCustomStyles() {
  const origin = window.location.origin;

  chrome.storage.sync.get([origin], (items) => {
    const settings = items[origin];
    if (!settings || settings.enabled === false) return;

    try {
      const selector = settings.selector || '#main';
      const targetElement = document.querySelector(selector);

      if (targetElement) {
        targetElement.style.maxWidth = settings.width + 'ch';
        targetElement.style.fontSize = settings.fontSize + 'px';
        targetElement.style.fontFamily = settings.fontFamily;
        targetElement.style.marginLeft = 'auto';
        targetElement.style.marginRight = 'auto';
        targetElement.style.lineHeight = '1.6';
      }
    } catch (err) {
      console.error('[YouRead] Error:', err);
    }
  });
}

applyCustomStyles();

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync') applyCustomStyles();
});
