(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const copyButton = document.querySelector('.copy-button');
  const copyLabel = document.querySelector('.copy-label');
  const feedback = document.querySelector('.copy-feedback');
  const email = 'ahounsounon@gmail.com';
  const storageKey = 'anselme-profile-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: light)');

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch {
      return null;
    }
  }

  function setTheme(theme, save = true) {
    root.dataset.theme = theme;
    const isLight = theme === 'light';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} theme`);
    document.querySelector('meta[name="theme-color"]').content = isLight ? '#e9f1ff' : '#07152b';
    if (save) {
      try { localStorage.setItem(storageKey, theme); } catch { /* Theme still works when storage is unavailable. */ }
    }
  }

  const savedTheme = getSavedTheme();
  setTheme(savedTheme || (systemTheme.matches ? 'light' : 'dark'), false);

  themeToggle.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  let feedbackTimer;
  function showFeedback(message, isError = false) {
    window.clearTimeout(feedbackTimer);
    feedback.textContent = message;
    feedback.classList.toggle('error', isError);
    feedback.hidden = false;
    copyLabel.textContent = isError ? 'Try Again' : 'Copied!';
    feedbackTimer = window.setTimeout(() => {
      feedback.hidden = true;
      feedback.classList.remove('error');
      copyLabel.textContent = 'Copy Email';
    }, 2400);
  }

  async function copyWithFallback(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    const succeeded = document.execCommand('copy');
    field.remove();
    if (!succeeded) throw new Error('Clipboard copy failed');
  }

  copyButton.addEventListener('click', async () => {
    try {
      await copyWithFallback(email);
      showFeedback('Email copied!');
    } catch {
      showFeedback('Unable to copy. Please select the email.', true);
    }
  });
})();
