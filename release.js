const purchase = document.querySelector('[data-single]');
if (purchase) {
  purchase.href = 'checkout.html';
  purchase.removeAttribute('aria-disabled');
  purchase.removeAttribute('aria-describedby');
  if (document.body.classList.contains('support')) purchase.textContent='Purchase The One';
}

// Paste the YouTube watch or share URL here when the video is published.
const singleVideoUrl = "";
const slot = document.querySelector("#single-video");
if (slot && singleVideoUrl && URL.canParse(singleVideoUrl)) {
  const url = new URL(singleVideoUrl);
  const id = url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.split("/").pop();
  if (/^[\w-]{11}$/.test(id || "")) {
    const player = document.createElement("iframe");
    player.src = "https://www.youtube-nocookie.com/embed/" + id;
    player.title = "The One — Vendetta";
    player.allow = "encrypted-media; picture-in-picture; fullscreen";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    const photo = slot.querySelector('img');
    // Keep a direct link on the portrait for visitors who disable embeds.
    const preview = document.createElement("a");
    preview.href = "https://www.youtube.com/watch?v=" + id;
    preview.setAttribute("aria-label", "Watch The One on YouTube");
    preview.append(photo);
    player.restorePreview = () => slot.replaceChildren(preview);
    slot.replaceChildren(window.allowVideoEmbed() ? player : preview);
  }
}
const musicVideo = document.querySelector('[data-one-youtube]');
if (musicVideo && singleVideoUrl && URL.canParse(singleVideoUrl)) {
  musicVideo.href = singleVideoUrl;
  musicVideo.title = 'The One on YouTube';
  musicVideo.setAttribute('aria-label', musicVideo.title);
}
