let currentOrigin = '';

const selectorInput = document.getElementById('selectorInput');
const widthInput = document.getElementById('widthInput');
const sizeInput = document.getElementById('sizeInput');
const fontInput = document.getElementById('fontInput');
const errorDisplay = document.getElementById('errorDisplay');
const widthVal = document.getElementById('widthVal');
const sizeVal = document.getElementById('sizeVal');

// 1. Initialize and Load Settings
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
      }
      updateDisplays();
    });
  } catch (e) {
    showError('Could not access URL information.');
  }
});

// 2. Helper: Show/Hide Error Messages
function showError(msg) {
  errorDisplay.textContent = msg;
  errorments.style.display = 'block';
}

function clearError() {
  errorDisplay.textContent = '';
  errorDisplay.style.display = 'none';
}

// 3. Helper: Validate CSS Selector
function isValidSelector(selector) {
  if (!selector) return false;
  try {
    // We try to create a dummy element and check if the selector works
    const dummy = document.createElement('div');
    dummy.setAttribute('data-test', 'true');
    document.body.appendChild(dummy);
    document.querySelector(selector); // If this throws, catch block runs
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

// 4. Event Listeners with Error Handling
const saveSettings = () => {
  const selector = selectorInput.value.trim();

  // VALIDATION STEP
  if (!isValidSelector(selector)) {
    showError('Invalid CSS Selector! Please check your syntax.');
  } else {
    clearError();
    const settings = {
      selector: selector,
      width: parseInt(widthInput.value),
      fontSize: parseInt(sizeInput.value),
      fontFamily: fontInput.value,
    };

    chrome.storage.sync.set({ [currentOrigin]: settings }, () => {
      console.log('Settings saved for ' + currentOrigin);
    });
  }
};

// Attach listeners to all inputs
[selectorInput, widthInput, sizeInput, fontInput].forEach((el) => {
  el.addEventListener('input', () => {
    updateDisplays();
    saveSettings();
  });
});

// Clear error when user starts typing again
selectorInput.addEventListener('keyup', clearError);
