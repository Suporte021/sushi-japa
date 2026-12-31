(() => {
  const $ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.getElementById('bar'), burger = document.querySelector('.burger'), nav = document.getElementById('menu');
  const toggle = o => { burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); nav.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.onclick = () => toggle(burger.getAttribute('aria-expanded') !== 'true');
  $('a', nav).forEach(a => a.onclick = () => toggle(false));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
  // reveal
  const els = $('.rv');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(e => e.classList.add('on'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .12 }); els.forEach(e => io.observe(e)); }
  // header + parallax
  const par = $('[data-par]'); let t = false;
  const upd = () => { bar.classList.toggle('scrolled', scrollY > 40); if (!reduce) par.forEach(p => p.style.transform = `translate3d(0,${scrollY * p.dataset.par}px,0)`); t = false; };
  addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true }); upd();

  // carrossel simples: deslize, botões e avanço automático com pausa
  const cardStep = c => {
    const card = c.querySelector(':scope > *');
    const gap = parseFloat(getComputedStyle(c).columnGap || getComputedStyle(c).gap) || 16;
    return (card ? card.getBoundingClientRect().width : 280) + gap;
  };
  const maxScroll = c => Math.max(0, c.scrollWidth - c.clientWidth - 2);
  const go = (c, dir) => {
    const max = maxScroll(c);
    const next = Math.min(max, Math.max(0, c.scrollLeft + dir * cardStep(c)));
    c.scrollTo({ left: next, behavior: reduce ? 'auto' : 'smooth' });
  };

  $('.arrows').forEach(a => {
    const c = document.getElementById(a.dataset.for), [p, n] = $('button', a);
    if (!c) return;
    p.onclick = () => { c.dispatchEvent(new Event('carousel-interact')); go(c, -1); };
    n.onclick = () => { c.dispatchEvent(new Event('carousel-interact')); go(c, 1); };
  });

  $('.car').forEach(c => {
    let paused = false, visible = false, resumeTimer = 0;
    const pause = () => { paused = true; clearTimeout(resumeTimer); };
    const resumeLater = () => { clearTimeout(resumeTimer); resumeTimer = setTimeout(() => { paused = false; }, 4000); };
    c.addEventListener('carousel-interact', () => { pause(); resumeLater(); });
    ['pointerdown', 'touchstart', 'wheel', 'focusin'].forEach(ev => c.addEventListener(ev, pause, { passive: true }));
    ['pointerup', 'touchend', 'mouseleave', 'focusout'].forEach(ev => c.addEventListener(ev, resumeLater, { passive: true }));
    c.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); pause(); go(c, 1); resumeLater(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); pause(); go(c, -1); resumeLater(); }
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(c);
    else visible = true;
    if (!reduce) setInterval(() => {
      if (paused || !visible) return;
      if (c.scrollLeft >= maxScroll(c) - 2) return;
      go(c, 1);
    }, 4200);
  });

  document.getElementById('ano').textContent = new Date().getFullYear();
})();
