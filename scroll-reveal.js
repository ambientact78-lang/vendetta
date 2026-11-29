const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!motionPreference.matches && !entry.target.matches(':focus-within')) {
        entry.target.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 520,
          easing: 'ease-out'
        });
      }
    }
  });

  for (const block of document.querySelectorAll('[data-reveal]')) {
    if (block.getBoundingClientRect().top >= window.innerHeight) observer.observe(block);
  }
}
