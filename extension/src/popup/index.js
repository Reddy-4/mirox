// Mirox Popup — No login, no server, just your API key

const noKeyScreen = document.getElementById('no-key-screen');
const mainScreen = document.getElementById('main-screen');
const apiKeyInput = document.getElementById('api-key-input');
const saveKeyBtn = document.getElementById('save-key-btn');
const removeKeyBtn = document.getElementById('remove-key-btn');
const keyError = document.getElementById('key-error');
const totalCountEl = document.getElementById('total-count');
const headerCount = document.getElementById('header-count');
const headerCountText = document.getElementById('header-count-text');

function showError(msg) {
  keyError.textContent = msg;
  keyError.style.display = 'block';
}

function hideError() {
  keyError.style.display = 'none';
}

function updateHeaderCount(count) {
  if (count > 0) {
    headerCount.style.display = 'flex';
    headerCountText.textContent = `${count} GENERATED`;
  }
}

function showMain(count) {
  noKeyScreen.style.display = 'none';
  mainScreen.style.display = 'block';
  totalCountEl.textContent = count || 0;
  updateHeaderCount(count || 0);
}

function showSetup() {
  noKeyScreen.style.display = 'block';
  mainScreen.style.display = 'none';
}

// Init
chrome.runtime.sendMessage({ type: 'GET_STATUS' }, (res) => {
  if (res && res.hasKey) {
    showMain(res.count);
  } else {
    showSetup();
  }
});

// Save key
saveKeyBtn.addEventListener('click', () => {
  const key = apiKeyInput.value.trim();
  if (!key) {
    showError('Please enter your Groq API key.');
    return;
  }
  if (!key.startsWith('gsk_')) {
    showError('Groq keys start with gsk_ — double check yours.');
    return;
  }
  hideError();
  saveKeyBtn.disabled = true;
  saveKeyBtn.textContent = 'SAVING...';

  chrome.runtime.sendMessage({ type: 'SAVE_KEY', key }, (res) => {
    if (res && res.success) {
      chrome.runtime.sendMessage({ type: 'GET_STATUS' }, (status) => {
        showMain(status?.count || 0);
      });
    } else {
      showError('Failed to save key. Please try again.');
      saveKeyBtn.disabled = false;
      saveKeyBtn.textContent = 'SAVE & ACTIVATE';
    }
  });
});

// Remove key
removeKeyBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'CLEAR_KEY' }, () => {
    showSetup();
  });
});

// Enter key to save
apiKeyInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') saveKeyBtn.click();
});
