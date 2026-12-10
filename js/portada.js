/* PORTADA · carrusel de tres fotos a pantalla completa (naturaleza, concierto y matrimonio).
   Cambia sola cada 7 segundos; se maneja con las flechas, las marcas, el teclado o el dedo.
   Se detiene con el botón de pausa, con el mouse encima de los botones, al usar el teclado y al salir de la pantalla. */
(function () {
  const p = document.querySelector('.portada');
  if (!p) return;
  const DURA = 7000;
  const laminas = [...p.querySelectorAll('.lamina')], palabras = [...p.querySelectorAll('.cambia > span')], pies = [...p.querySelectorAll('.portada-pie > p')];
  const marcas = [...p.querySelectorAll('.portada-marcas button:not(.pausa)')], pausa = p.querySelector('.pausa');
  const quieta = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let k = 0, detenida = quieta, encima = false, foco = false, visible = true, lista = true, lleva = 0, antes = 0;

  function ir(n) {
    const viejo = k;
    k = (n + laminas.length) % laminas.length; lleva = 0;
    [laminas, palabras, pies].forEach(l => l.forEach((x, i) => {
      x.classList.toggle('activa', i === k);
      x.classList.toggle('sale', i === viejo && i !== k);
      if (i === k) { x.removeAttribute('aria-hidden'); x.inert = false; } else { x.setAttribute('aria-hidden', 'true'); x.inert = true; }
    }));
    marcas.forEach((m, i) => { m.toggleAttribute('aria-current', false); if (i === k) m.setAttribute('aria-current', 'true'); m.style.setProperty('--va', 0); });
    const sig = laminas[(k + 1) % laminas.length].querySelector('img'); sig.loading = 'eager';   // la próxima ya queda cargada
  }
  function pintarPausa() {
    pausa.setAttribute('aria-pressed', detenida); p.classList.toggle('detenida', detenida);
    pausa.setAttribute('aria-label', detenida ? 'Seguir cambiando las fotos' : 'Detener el cambio de fotos');
  }
  function cuadro(t) {
    const dt = Math.min(100, t - antes); antes = t;
    if (lista && visible && !detenida && !encima && !foco && !document.hidden) {
      lleva += dt; marcas[k].style.setProperty('--va', Math.min(1, lleva / DURA));
      if (lleva >= DURA) ir(k + 1);
    }
    if (visible) requestAnimationFrame(cuadro);
  }
  p.querySelector('.ant').addEventListener('click', () => ir(k - 1));
  p.querySelector('.sig').addEventListener('click', () => ir(k + 1));
  marcas.forEach((m, i) => m.addEventListener('click', () => ir(i)));
  pausa.addEventListener('click', () => { detenida = !detenida; pintarPausa(); });
  p.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') ir(k - 1); if (e.key === 'ArrowRight') ir(k + 1); });
  p.querySelectorAll('button, a').forEach(b => {
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') encima = true; });
    b.addEventListener('pointerleave', () => { encima = false; });
  });
  p.addEventListener('focusin', (e) => { foco = e.target.matches(':focus-visible'); });
  p.addEventListener('focusout', () => { foco = false; });
  // Con el dedo: de lado cambia la foto, hacia arriba o abajo sigue bajando la página
  let x0 = null, y0 = 0;
  p.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  p.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) ir(k + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('portada-lista', () => { lista = true; p.classList.add('lista'); });
  if (lista) p.classList.add('lista');
  new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !visible) { antes = performance.now(); requestAnimationFrame(cuadro); } visible = v; }, { threshold: .25 }).observe(p);
  ir(0); pintarPausa(); requestAnimationFrame((t) => { antes = t; cuadro(t); });
})();
