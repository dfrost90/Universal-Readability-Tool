function applyCustomStyles() {
  const origin = window.location.origin;

  chrome.storage.sync.get([origin], (items) => {
    const settings = items[origin];
    if (!settings) return;

    try {
      const selector = settings.selector || '#main';
      const targetElement = document.querySelector(selector);

      // Check if the element actually exists on this page
      if (!targetElement) {
        console.warn(
          `[Readability Tool] Selector "${selector}" not found on this page.`
        );
        return;
      }

      // Apply styles safely
      targetElement.style.maxWidth = settings.width + 'ch';
      targetElement.style.fontSize = settings.fontSize + 'px';
      targetElement.style.fontFamily = settings.fontFamily;
      targetElement.style.marginLeft = 'auto';
      targetElement.style.marginRight = 'auto';
      targetElement.style.lineHeight = '1.6';
    } catch (err) {
      console.error('[Readability Tool] Error applying styles:', err);
    }
  });
}

// Run on load and when storage changes
applyCustomStyles();

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync') {
    applyCustomStyles();
  }
});
