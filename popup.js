let currentOrigin = '';

const selectorInput = document.getElementById('selectorInput');
const widthInput = document.getElementById('widthInput');
const sizeInput = document.getElementById('sizeInput');
const fontInput = document.getElementById('fontInput');
const enableToggle = document.getElementById('enableToggle'); // New!
const errorDisplay = document.getElementById('errorDisplay');
const widthVal = document.getElementById('widthVal');
const sizeVal = document.getElementById('sizeVal');

// 1. Load settings for the active tab
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (!tabs[0]) return;
  try {
    const url = new URL(tabs[0].url);
    currentOrigin = url.origin;
    document.getElementById('currentDomain').textContent =
      'Editing: ' + currentOrigin;

    chrome.storage.sync.get([currentOrigin], (items) => {
      if (items[currentOrigin]) {
        const s = items[currentOrigin];
        selectorInput.value = s.selector || '#main';
        widthInput.value = s.width || 75;
        sizeInput.value = s.fontSize || 18;
        fontInput.value = s.fontFamily || "'Georgia', serif";
        enableToggle.checked = s.enabled !== false; // Default to true if undefined
      }
      updateDisplays();
    });
  } catch (e) {
    showError('Could not access URL information.');
  }
});

function showError(msg) {
  errorDisplay.textContent = msg;
  errorDisplay.style.display = 'block';
}

function clearError() {
  errorDisplay.textContent = '';
  errorDisplay.style.display = 'none';
}

function isValidSelector(selector) {
  if (!selector) return false;
  try {
    const dummy = document.createElement('div');
    dummy.setAttribute('data-test', 'true');
    document.body.appendChild(dummy);
    document.querySelector(selector);
    document.body.removeChild(dummy);
    return true;
  } catch (e) {
    return false;
  }
}

function updateDisplays() {
  widthVal.textContent = widthInput.value;
  sizeVal.textContent = sizeInput.value;
}

// 2. The Save Function (Now includes 'enabled' state)
const saveSettings = () => {
  const selector = selectorInput.value.trim();

  if (!isValidSelector(selector)) {
    showError('Invalid CSS Selector!');
  } else {
    clearError();
    const settings = {
      selector: selector,
      width: parseInt(widthInput.value),
      fontSize: parseInt(sizeInput.value),
      fontFamily: fontInput.value,
      enabled: enableToggle.checked, // Save the toggle state!
    };

    chrome.storage.sync.set({ [currentOrigin]: settings });
  }
};

// 3. Attach listeners to all inputs including the toggle
[selectorInput, widthInput, sizeInput, fontInput, enableToggle].forEach(
  (el) => {
    el.addEventListener('input', () => {
      updateDisplays();
      saveSettings();
    });
  }
);
