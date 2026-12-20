(() => {
  const header = document.querySelector('.site-header');
  const action = document.querySelector('main [data-single], main .guide-action');
  header.innerHTML = `
  <a class="brand" href="index.html">Vendetta</a>
  <nav class="main-nav" aria-label="Main">
    <a href="music.html">Music</a>
    <a href="feature.html">Features &amp; Booking</a>
    <a href="video.html">Video Shoots</a>
    <a href="admin/">Login</a>
  </nav>
  <nav class="profiles" aria-label="Streaming and social links">
    <a href="https://open.spotify.com/artist/3orquUnBADLYKIZwhU2bjW" target="_blank" rel="noopener noreferrer" aria-label="Vendetta on Spotify" title="Spotify">
      <img src="assets/spotify.svg" alt="" width="19" height="19">
    </a>
    <a href="https://music.apple.com/us/artist/vendetta/6800421364" target="_blank" rel="noopener noreferrer" aria-label="Vendetta on Apple Music" title="Apple Music">
      <img src="assets/applemusic.svg" alt="" width="19" height="19">
    </a>
    <a href="https://www.youtube.com/@Official-Vendetta" target="_blank" rel="noopener noreferrer" aria-label="Vendetta on YouTube" title="YouTube">
      <img src="assets/youtube.svg" alt="" width="19" height="19">
    </a>
    <a href="https://www.instagram.com/kris.vendetta" target="_blank" rel="noopener noreferrer" aria-label="Vendetta on Instagram" title="Instagram">
      <img src="assets/instagram.svg" alt="" width="19" height="19">
    </a>
  </nav>
  <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded="false">
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20M2 12h20M2 19h20"/></svg>
  </button>`;
  const trigger = header.querySelector('.menu-toggle');
  const profiles = header.querySelector('.profiles');
  const profileAnchor = document.querySelector('main .actions > a:last-child') || action;
  if (profiles && profileAnchor) profileAnchor.after(profiles.cloneNode(true));

  const panel = document.createElement('dialog');
  panel.id = 'mobile-menu';
  panel.setAttribute('aria-label', 'Site navigation');
  panel.innerHTML = `
    <div class="menu-head">
      <button type="button" class="menu-close" aria-label="Close menu" autofocus>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M21 3L3 21"/></svg>
      </button>
    </div>
    <div class="menu-scroll"></div>
    <div class="menu-credit">POWERED BY <a href="https://reimagebs.com" target="_blank" rel="noopener noreferrer">REIMAGE</a></div>`;
  document.body.append(panel);
  const close = panel.querySelector('.menu-close');
  const head = panel.querySelector('.menu-head');
  const middle = panel.querySelector('.menu-scroll');
  head.prepend(header.querySelector('.brand').cloneNode(true));
  const mobileNav = header.querySelector('.main-nav').cloneNode(true);
  const home = document.createElement('a');
  home.href = header.querySelector('.brand').href;
  home.textContent = 'Home';
  mobileNav.prepend(home);
  middle.append(mobileNav);

  // release.js has already applied the current page's launch settings.
  if (action) {
    const copy = action.cloneNode(true);
    copy.removeAttribute('data-single');
    copy.classList.add('menu-action');
    if (copy.hasAttribute('aria-disabled')) copy.tabIndex = 0;
    middle.append(copy);
  }
  if (profiles) middle.append(profiles.cloneNode(true));

  function layout(rect) {
    close.style.left = (rect.left + rect.width/2) + 'px';
    close.style.top = (rect.top + rect.height/2) + 'px';
  }

  function resize() {
    if (!panel.open) return;
    if (!trigger.getClientRects().length) return dismiss();
    layout(trigger.getBoundingClientRect());
  }
  const observer = new ResizeObserver(resize);
  let savedY = 0;
  trigger.addEventListener('click', () => {
    const rect = trigger.getBoundingClientRect();
    savedY = window.scrollY;
    trigger.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-open');
    panel.showModal();
    layout(rect);
    middle.scrollTop = 0;
    close.focus({preventScroll:true});
    observer.observe(panel);
    window.addEventListener('resize', resize);
  });

  function dismiss() {
    if (!panel.open) return;
    window.removeEventListener('resize', resize);
    observer.disconnect();
    panel.close();
    trigger.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-open');
    window.scrollTo({top:savedY,behavior:'instant'});
    if (trigger.getClientRects().length) trigger.focus({preventScroll:true});
  }
  close.addEventListener('click', dismiss);
  panel.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  panel.addEventListener('click', event => {
    if (event.target.closest('a[href]')) dismiss();
  });
  panel.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const items = [...panel.querySelectorAll('button, a[href], [tabindex="0"]')];
    const next = items.indexOf(document.activeElement) + (event.shiftKey ? -1 : 1);
    if (next < 0 || next >= items.length) {
      event.preventDefault();
      items[next < 0 ? items.length-1 : 0].focus();
    }
  });
})();
