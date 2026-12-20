const screenArea = document.querySelector('.screen');
const poster = screenArea.querySelector('.poster');
const title = document.querySelector('.credits h3');
const youtube = document.querySelector('.credits a');
const reel = document.querySelector('#reel');
const controls = document.querySelector('.controls');
const [previous, next] = controls.querySelectorAll('button');

// Public YouTube counts checked December 17, 2026.
const views = {
  Fo9qMPSjpgY: 51970,
  '-ztHbjthl_A': 15030,
  KNX19Zc0rNc: 2037,
  Z0FTP9Vedo4: 3548,
};

function showViews(link) {
  link.querySelector('.view-count')?.remove();
  link.removeAttribute('aria-describedby');
  const id = new URL(link.href).searchParams.get('v');
  if (!views[id]) return;
  const badge = document.createElement('small');
  badge.className = 'view-count';
  badge.id = 'views-' + id;
  badge.textContent = views[id].toLocaleString('en-US') + ' views';
  badge.title = 'YouTube views as of December 17, 2026';
  link.append(badge);
  link.setAttribute('aria-describedby', badge.id);
}

const films = [poster, ...reel.children].map(link => link.href);
let playbackOrder = films;
const spotlight = matchMedia('(min-width: 901px)');
const theOne = 'ie-1s0xk-U8';
const rotation = ['Fo9qMPSjpgY', '-ztHbjthl_A', theOne];
const rotateFrom = Date.parse('2027-01-03T05:03:30Z');
function updateFeature() {
  poster.querySelector('.film-credit').textContent =
    poster.href.endsWith(theOne) ? 'Vendetta' : 'Directed by Vendetta';
  showViews(poster);
  poster.querySelector('strong').textContent = title.textContent;
  const count = poster.querySelector('.view-count');
  poster.querySelector('.film-views').textContent = count?.textContent || '';
}
// Count homepage loads and restored visits, independent of manual selections.
function rotateSpotlight() {
  let selected = theOne;
  if (Date.now() >= rotateFrom) {
    const key = 'vendetta:threeVideoSpotlight';
    try {
      const index = Math.max(0, rotation.indexOf(localStorage.getItem(key)));
      selected = rotation[index];
      localStorage.setItem(key, rotation[(index + 1) % rotation.length]);
    } catch {
      selected = rotation[Math.floor(Date.now() / 86400000) % rotation.length];
    }
  }
  const clip = reel.querySelector('.clip[href$="' + selected + '"]');
  if (clip) swapFeature(clip);
  else {
    screenArea.querySelector('iframe')?.restorePreview();
    updateFeature();
  }
  // Start the arrows with this visit's headliner, then its counterpart.
  playbackOrder = [poster.href, ...films.filter(href => href !== poster.href)];
  reel.scrollLeft = 0;
}
rotateSpotlight();
reel.querySelectorAll('.clip').forEach(showViews);
window.addEventListener('pageshow', event => {
  if (event.persisted) rotateSpotlight();
});

// Modified clicks keep the YouTube links' normal browser behavior.
function localClick(event) {
  return !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0;
}

function playFeatured(event) {
  if (!localClick(event)) return;
  if (!window.allowVideoEmbed()) {
    // The poster already links directly to the selected video.
    if (event.currentTarget !== poster) {
      event.preventDefault();
      window.location.assign(poster.href);
    }
    return;
  }
  event.preventDefault();
  if (!spotlight.matches) {
    screenArea.scrollIntoView({block:'start', behavior:'instant'});
  }
  const existing = screenArea.querySelector('iframe');
  if (existing) {
    existing.focus({preventScroll:true});
    return;
  }
  const player = document.createElement('iframe');
  const id = new URL(poster.href).searchParams.get('v');
  player.title = title.textContent + ' — Vendetta';
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1';
  const count = poster.querySelector('.view-count');
  if (count) title.after(count);
  player.restorePreview = () => {
    if (count) poster.append(count);
    screenArea.replaceChildren(poster);
  };
  screenArea.replaceChildren(player);
  player.focus({preventScroll:true});
}

poster.addEventListener('click', playFeatured);
document.querySelector('.hero a[href="#videos"]').addEventListener('click', event => {
  if (!spotlight.matches) playFeatured(event);
});

function swapFeature(clip) {
  // Swap the selection with the old feature so the strip never loses a slot.
  const label = clip.querySelector('span');
  const photo = clip.querySelector('img');
  const cover = poster.querySelector('img');
  [poster.href, clip.href] = [clip.href, poster.href];
  [cover.src, photo.src] = [photo.src, cover.src];
  [title.textContent, label.textContent] = [label.textContent, title.textContent];
  poster.setAttribute('aria-label', 'Play ' + title.textContent);
  clip.setAttribute('aria-label', 'Feature ' + label.textContent);
  youtube.href = poster.href;
  document.querySelector('.credits .view-count')?.remove();
  updateFeature();
  showViews(clip);
  // Reinsert the outgoing feature in the original queue order.
  const position = films.indexOf(clip.href);
  const following = [...reel.children].find(item => item !== clip && films.indexOf(item.href) > position);
  reel.insertBefore(clip, following || null);
  reel.scrollLeft = 0;
  screenArea.replaceChildren(poster);
}

reel.addEventListener('click', event => {
  const clip = event.target.closest('.clip');
  if (!clip || !localClick(event)) return;
  event.preventDefault();
  swapFeature(clip);
  poster.focus({preventScroll:true});
  screenArea.scrollIntoView({block:'nearest'});
});

function updateControls() {
  if (spotlight.matches) {
    previous.disabled = next.disabled = false;
    return;
  }
  previous.disabled = reel.scrollLeft <= 1;
  next.disabled = reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 1;
}
function move(direction) {
  // Desktop shows the whole strip, so the arrows advance the feature.
  if (spotlight.matches) {
    const index = (playbackOrder.indexOf(poster.href) + direction + playbackOrder.length) % playbackOrder.length;
    [...reel.children].find(link => link.href === playbackOrder[index]).click();
    return;
  }
  const step = reel.children[1].offsetLeft - reel.children[0].offsetLeft;
  reel.scrollBy({left:direction * step, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
previous.onclick = () => move(-1);
next.onclick = () => move(1);
reel.addEventListener('scroll', updateControls);
new ResizeObserver(updateControls).observe(reel);
controls.hidden = false;
updateControls();
