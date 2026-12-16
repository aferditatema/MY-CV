(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.menu');
  const toTop = document.querySelector('.to-top');
  const links = [...menu.querySelectorAll('a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));

  /* Menuja mobile */
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Mbyll menunë' : 'Hap menunë');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      burger.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.header')) setMenu(false);
  });

  /* Lidhja aktive dhe butoni "në fillim" */
  const onScroll = () => {
    const line = window.scrollY + window.innerHeight * 0.35;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let current = 0;
    sections.forEach((s, i) => { if (s.offsetTop <= line) current = i; });
    if (atEnd) current = sections.length - 1;
    links.forEach((a, i) => {
      a.classList.toggle('active', i === current);
      if (i === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    toTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0 }); /* butësia vjen nga CSS */
    document.querySelector('.logo').focus({ preventScroll: true });
  });

  /* Shfaqja e seksioneve */
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.05 });
    items.forEach(el => observer.observe(el));
  } else {
    items.forEach(el => el.classList.add('visible'));
  }

  /* Viti aktual */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
