const revealItems = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 90) {
      item.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const statValues = document.querySelectorAll('.stat-value');

statValues.forEach((stat) => {
  const target = parseFloat(stat.dataset.target || '0');
  const decimals = parseInt(stat.dataset.decimals || '0', 10);
  const suffix = stat.dataset.suffix || '';
  let current = 0;
  const duration = 1400;
  const start = performance.now();

  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    current = target * eased;
    stat.textContent = current.toFixed(decimals) + suffix;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      stat.textContent = target.toFixed(decimals) + suffix;
    }
  };

  requestAnimationFrame(update);
});
