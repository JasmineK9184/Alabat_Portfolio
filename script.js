document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('header nav');
  const btn = document.querySelector('header button');
  if (!nav || !btn) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('hidden');
    nav.classList.toggle('flex');
    nav.classList.toggle('flex-col');
    nav.classList.toggle('items-start');
    nav.classList.toggle('gap-4');
  });

  // Close mobile nav after clicking a link
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (getComputedStyle(btn).display !== 'none') {
        nav.classList.add('hidden');
        nav.classList.remove('flex', 'flex-col', 'items-start', 'gap-4');
      }
    });
  });
});
