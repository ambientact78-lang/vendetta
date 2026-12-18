// Keep all links visible without JavaScript. Collapse on narrow screens only.
(() => {
  document.querySelector('.footer-owner time').textContent = new Date().getFullYear();
  const small = matchMedia('(max-width: 640px)');
  document.querySelectorAll('.footer-groups section').forEach(group => {
    const heading = group.querySelector('h2');
    const list = heading.nextElementSibling;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = heading.textContent;
    button.setAttribute('aria-controls', list.id);
    const toggle = expanded => {
      list.hidden = !expanded;
      button.setAttribute('aria-expanded', String(expanded));
    };
    button.addEventListener('click', () => toggle(list.hidden));
    const layout = () => {
      if (small.matches) heading.replaceChildren(button);
      else heading.textContent = button.textContent;
      toggle(!small.matches || list.contains(document.activeElement));
    };
    small.addEventListener('change', layout);
    layout();
  });
})();

// On Links, extend the navy area by the portion of the footer that would be visible.
const feature = document.querySelector('.links .single-feature');
if (feature) {
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  const extendPage = () => {
    const room = innerHeight - header.getBoundingClientRect().height - feature.getBoundingClientRect().height;
    const tail = Math.max(0, Math.min(room, footer.getBoundingClientRect().height));
    document.body.style.setProperty('--links-tail', tail + 'px');
  };
  const observer = new ResizeObserver(extendPage);
  [header, feature, footer].forEach(element => observer.observe(element));
  window.addEventListener('resize', extendPage);
  extendPage();
}
