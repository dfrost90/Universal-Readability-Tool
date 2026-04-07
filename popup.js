let currentOrigin = '';

const selectorInput = document.getElementById('selectorInput');
const widthInput = document.getElementById('widthInput');
const sizeInput = document.getElementById('sizeInput');
const fontInput = document.getElementById('fontInput');
const enableToggle = document.getElementById('enableToggle');
const errorDisplay = document.getElementById('errorDisplay');
const widthVal = document.getElementById('widthVal');
const sizeVal = document.getElementById('sizeVal');

// 1. Load settings from storage
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (!tabs[0] || !tabs[0].url) return;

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
        enableToggle.checked = s.enabled !== false;
      }
      updateDisplays();
    });
  } catch (e) {
    console.error(e);
  }
});

function updateDisplays() {
  widthVal.textContent = widthInput.value;
  sizeVal.textContent = sizeInput.value;
}

function showError(msg) {
  errorDisplay.textContent = msg;
  errorDisplay.style.display = 'block';
}

function clearError() {
  errorDisplay.textContent = '';
  errorDisplay.style.display = 'none';
}

// 2. Save Function
const saveSettings = () => {
  const selector = selectorInput.value.trim();

  if (!selector) {
    showError('Selector cannot be empty!');
    return;
  }

  try {
    const dummy = document.createElement('div');
    dummy.setAttribute('data-test', 'true');
    document.body.appendChild(dummy);
    document.querySelector(selector);
    document.body.removeChild(dummy);
    clearError();
  } catch (e) {
    showError('Invalid CSS Selector!');
    return;
  }

  const settings = {
    selector: selector,
    width: parseInt(widthInput.value),
    fontSize: parseInt(sizeInput.value),
    fontFamily: fontInput.value,
    enabled: enableToggle.checked,
  };

  chrome.storage.sync.set({ [currentOrigin]: settings });
};

// 3. Listeners
[selectorInput, widthInput, sizeInput, fontInput].forEach((el) => {
  el.addEventListener('input', () => {
    updateDisplays();
    saveSettings();
  });
});

enableToggle.addEventListener('change', saveSettings);
