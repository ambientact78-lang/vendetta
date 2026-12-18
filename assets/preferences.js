(() => {
  const key = 'vendetta:youtube';
  window.allowVideoEmbed = () => {
    try { return localStorage.getItem(key) !== 'external'; }
    catch { return false; }
  };
  function unloadPlayers() {
    if (window.allowVideoEmbed()) return;
    document.querySelectorAll('iframe[src*="youtube-nocookie.com"]').forEach(player => {
      if (player.restorePreview) player.restorePreview();
    });
  }
  window.addEventListener('storage', unloadPlayers);
  window.addEventListener('pageshow', unloadPlayers);
  const form = document.querySelector('#preferences');
  if (!form) return;
  form.hidden = false;
  form.elements.youtube.value = window.allowVideoEmbed() ? 'embed' : 'external';
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      localStorage.setItem(key, form.elements.youtube.value);
      form.querySelector('output').textContent = 'Saved in this browser.';
    } catch {
      form.querySelector('output').textContent = 'Browser storage is blocked. Use the YouTube links to watch videos.';
    }
  });
  form.addEventListener('change', () => { form.querySelector('output').textContent = ''; });
})();
