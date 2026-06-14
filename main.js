const btn   = document.getElementById('a11y-btn');
const panel = document.getElementById('a11y-panel');

btn.addEventListener('click', () => {
  const aberto = panel.classList.toggle('aberto');
  btn.setAttribute('aria-expanded', aberto);
});

document.addEventListener('click', e => {
  if (!panel.contains(e.target) && e.target !== btn) {
    panel.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
  }
});

document.getElementById('contraste').addEventListener('change', e =>
  document.body.classList.toggle('a11y-contraste', e.target.checked));

document.getElementById('grande').addEventListener('change', e =>
  document.body.classList.toggle('a11y-grande', e.target.checked));

document.querySelectorAll('details').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('details[open]').forEach(o => {
      if (o !== d) o.removeAttribute('open');
    });
  });
});
