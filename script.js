(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in'));
    document.querySelectorAll('.brush').forEach(el => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        const divider = entry.target.querySelector('.divider');
        if (divider) divider.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

  // Hero underline draws in once, on load.
  const heroUnderline = document.querySelector('.brush--underline');
  if (heroUnderline) requestAnimationFrame(() => heroUnderline.classList.add('is-visible'));

  // Footer divider.
  const footerDivider = document.querySelector('.curtain-close .divider');
  const footerIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        footerIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  if (footerDivider) footerIo.observe(footerDivider);
})();
