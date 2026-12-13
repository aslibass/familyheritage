// Journey map: draw the route once when visible, and link stages to map badges.
(function () {
  const map = document.getElementById('jmap');
  if (!map) return;
  map.classList.add('js');

  const stages = map.querySelectorAll('.jmap-stages li');
  const badges = map.querySelectorAll('.jmap-badge');
  const dots = map.querySelectorAll('.jmap-dot');

  function select(n) {
    stages.forEach(li => li.classList.toggle('is-active', li.dataset.stage === n));
    badges.forEach(b => b.classList.toggle('is-active', b.dataset.stage === n));
    dots.forEach(d => { d.style.fill = d.dataset.stage === n ? 'var(--blue)' : ''; });
  }

  stages.forEach(li => li.querySelector('button').addEventListener('click', () => select(li.dataset.stage)));
  badges.forEach(b => {
    b.addEventListener('click', () => {
      select(b.dataset.stage);
      const li = map.querySelector('.jmap-stages li[data-stage="' + b.dataset.stage + '"]');
      if (li) li.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.dispatchEvent(new Event('click')); } });
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { map.classList.add('drawn'); io.disconnect(); } });
  }, { threshold: 0.35 });
  io.observe(map.querySelector('.jmap-figure'));
})();
