(() => {
  const dialog = document.querySelector('#track-player');
  const fallback = dialog.querySelector('.youtube-link');
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('close', () => dialog.querySelector('iframe')?.remove());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  document.querySelector('.songs').addEventListener('click', event => {
    const song = event.target.closest('.song');
    if (!song || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        !window.allowVideoEmbed?.() || !dialog.showModal) return;
    event.preventDefault();
    const name = song.querySelector('.song-title').textContent;
    const id = new URL(song.href).searchParams.get('v');
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1';
    player.title = name + ' — Vendetta';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.restorePreview = () => dialog.close();
    dialog.querySelector('h2').textContent = name;
    fallback.href = song.href;
    fallback.before(player);
    dialog.showModal();
  });
})();
