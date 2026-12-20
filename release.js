const purchase = document.querySelector('[data-single]');
if (purchase) {
  purchase.href = 'checkout.html';
  purchase.removeAttribute('aria-disabled');
  purchase.removeAttribute('aria-describedby');
  if (document.body.classList.contains('support')) purchase.textContent='Purchase The One';
}

const singleVideoUrl = "https://www.youtube.com/watch?v=ie-1s0xk-U8";
const slot = document.querySelector("#single-video");
const preview = slot?.querySelector("a");
if (preview && window.allowVideoEmbed?.()) {
  const player = document.createElement("iframe");
  player.src = "https://www.youtube-nocookie.com/embed/ie-1s0xk-U8?playsinline=1&rel=0";
  player.title = "The One — Vendetta";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.restorePreview = () => slot.replaceChildren(preview);
  slot.replaceChildren(player);
}
const musicVideo = document.querySelector('[data-one-youtube]');
if (musicVideo && singleVideoUrl && URL.canParse(singleVideoUrl)) {
  musicVideo.href = singleVideoUrl;
  musicVideo.title = 'The One on YouTube';
  musicVideo.setAttribute('aria-label', musicVideo.title);
}
