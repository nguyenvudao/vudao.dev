(() => {
  const content = document.querySelector('article .content');
  const bar = document.querySelector('#reading-progress .bar');
  const percent = document.querySelector('#reading-progress .percent');

  const update = () => {
    const scrolled = Math.max(0, window.scrollY);
    const remaining = Math.max(0, content.getBoundingClientRect().bottom - window.innerHeight);
    const ratio = remaining === 0 ? 1 : scrolled / (scrolled + remaining);
    const value = `${Math.round(ratio * 100)}%`;

    bar.style.width = value;
    percent.textContent = value;
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  new ResizeObserver(update).observe(content);
})();
