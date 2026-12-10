/* Comportamiento común: menú, comparador antes/después, visor de fotos, tarjetas. */
(function () {
  const P = window.PORTAFOLIO || [];
  // Fotos nuevas que se suman a una categoría desde js/grupos.js (sin tocar datos.js)
  P.forEach(c => ((window.EXTRA || {})[c.id] || []).forEach(n => { if (!c.fotos.some(f => f.f === `${c.id}/${n}`)) c.fotos.push({ f: `${c.id}/${n}`, t: '' }); }));
  P.forEach(c => c.fotos.forEach(f => { const t = (window.TEXTOS || {})[f.f]; if (t) f.t = t; }));
  P.forEach(c => { const fuera = (window.FUERA || {})[c.id] || []; c.fotos = c.fotos.filter(f => !fuera.includes(f.f.slice(c.id.length + 1)) && !fuera.includes(f.f)); });
  // Categorías que se juntan, nombres nuevos y orden (todo en js/grupos.js)
  const UNIR = window.UNIR || {}, ORDEN = window.ORDEN || [];
  Object.entries(UNIR).forEach(([de, a]) => {
    const i = P.findIndex(c => c.id === de), d = P.find(c => c.id === a);
    if (i >= 0 && d) { d.fotos.push(...P[i].fotos); P.splice(i, 1); }
  });
  P.forEach(c => { c.titulo = (window.TITULOS || {})[c.id] || c.titulo; c.bajada = (window.BAJADAS || {})[c.id] || c.bajada; });
  P.sort((a, b) => (ORDEN.indexOf(a.id) + 1 || 99) - (ORDEN.indexOf(b.id) + 1 || 99));
  const NO_FOTOGRAFIA = ['cuadros-de-generacion', 'fotomontajes'];   // son proyectos aparte de "Fotografías"
  const FOTOGRAFIAS = P.filter(c => !NO_FOTOGRAFIA.includes(c.id));
  const foto = (f) => `fotos/${f}.jpg`;
  const flecha = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const params = new URLSearchParams(location.search);
  const catActual = document.body.dataset.pagina === 'categoria' ? (UNIR[params.get('c')] || params.get('c')) : null;
  const formato = params.get('formato');

  /* ---------- Encabezado y menú ---------- */
  const cab = document.querySelector('.encabezado');
  if (cab) {
    const pag = document.body.dataset.pagina;
    const enlace = (url, texto, aqui, nota) => `<a href="${url}"${aqui ? ' aria-current="page"' : ''}>${texto}${nota ? `<small>${nota}</small>` : ''}</a>`;
    const grupo = (texto, activo, html, clase) => `
      <div class="desplegar${activo ? ' activo' : ''}">
        <button aria-expanded="false" aria-haspopup="true">${texto} <svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg></button>
        <div class="submenu${clase ? ' ' + clase : ''}">${html}</div>
      </div>`;
    const lado = (texto, url, activo, html, aqui) => `
      <div class="con-lado${activo ? ' activo' : ''}">${enlace(url, texto + '<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>', aqui)}<div class="lado">${html}</div></div>`;
    const CUADROS = 'categoria.html?c=cuadros-de-generacion', enCuadros = catActual === 'cuadros-de-generacion';
    cab.querySelector('.menu').innerHTML =
      grupo('Sobre mí', ['sobre-mi', 'por-que', 'historia'].includes(pag),
        enlace('sobre-mi.html', 'Este soy yo', pag === 'sobre-mi') + enlace('por-que-elegirme.html', '¿Por qué elegirme?', pag === 'por-que') + enlace('mi-historia.html', 'Mi historia', pag === 'historia')) +
      grupo('Proyectos', !!catActual || pag === 'fotografias',
        // Fotografía y Cuadros abren a su lado sus apartados al pasar el mouse (o al tocarlos con el teclado)
        lado('<b>Fotografía</b>', 'fotografias.html', pag === 'fotografias' || (!!catActual && !NO_FOTOGRAFIA.includes(catActual)),
          FOTOGRAFIAS.map(c => enlace(`categoria.html?c=${c.id}`, c.titulo, c.id === catActual)).join(''), pag === 'fotografias') +
        lado('<b>Cuadros de graduación</b>', CUADROS, enCuadros,
          enlace(CUADROS + '&formato=horizontal', 'Horizontales', enCuadros && formato === 'horizontal') + enlace(CUADROS + '&formato=vertical', 'Verticales', enCuadros && formato === 'vertical'), enCuadros && !formato) +
        enlace('categoria.html?c=fotomontajes', '<b>Fotomontaje</b>', catActual === 'fotomontajes')) +
      grupo('Programas', pag === 'ajustar' || pag === 'express',
        enlace('ajustar.html', '<b>VSO App</b><small>Mejora tus fotos en el navegador</small>', pag === 'ajustar') +
        enlace('fotografia-express.html#vso-ex', '<b>VSO EX</b><small>El programa de la fotografía express</small>', pag === 'express')) +
      '<a href="#contacto">Contáctanos</a>';
    const desplegables = [...cab.querySelectorAll('.desplegar')];
    const cerrarOtros = (d) => desplegables.forEach(x => { if (x !== d) x.classList.remove('abierto'); });
    desplegables.forEach(desp => {
      const btn = desp.querySelector('button');
      btn.addEventListener('click', (e) => { const conMouse = e.detail > 0 && innerWidth > 760 && matchMedia('(hover: hover)').matches; cerrarOtros(desp); desp.classList.toggle('abierto', conMouse || !desp.classList.contains('abierto')); });
      new MutationObserver(() => btn.setAttribute('aria-expanded', desp.classList.contains('abierto'))).observe(desp, { attributes: true, attributeFilter: ['class'] });
      if (matchMedia('(hover: hover)').matches) {
        desp.addEventListener('mouseenter', () => { if (innerWidth > 760) { cerrarOtros(desp); desp.classList.add('abierto'); } });
        desp.addEventListener('mouseleave', () => { if (innerWidth > 760) desp.classList.remove('abierto'); });
      }
      desp.addEventListener('keydown', (e) => { if (e.key === 'Escape' && desp.classList.contains('abierto')) { desp.classList.remove('abierto'); btn.focus(); } });
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.desplegar')) cerrarOtros(null); });
    const bm = cab.querySelector('.boton-menu');
    bm.addEventListener('click', () => { const a = document.body.classList.toggle('menu-abierto'); bm.setAttribute('aria-expanded', a); });
    cab.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-abierto'); bm.setAttribute('aria-expanded', false); }));

    // En la portada, el encabezado va transparente sobre la foto hasta que se empieza a bajar
    // Sobre la animación del logo no se ve; aparece al bajar, y sobre las fotos de la portada va transparente
    const portada = document.querySelector('.portada'), intro = document.querySelector('.intro');
    if (portada) {
      const revisar = () => {
        const abierto = document.body.classList.contains('menu-abierto');
        cab.classList.toggle('oculto', !!intro && scrollY < intro.offsetHeight * .6 && !abierto);
        const r = portada.getBoundingClientRect();
        cab.classList.toggle('sobre-foto', r.top <= 40 && r.bottom > 120 && !abierto);
      };
      addEventListener('scroll', revisar, { passive: true }); bm.addEventListener('click', revisar); revisar();
    }
  }

  /* ---------- Pie con el contacto: el cierre de todas las páginas ---------- */
  const pie = document.querySelector('.pie-contacto');
  if (pie) {
    pie.innerHTML = `
      <div class="contenedor">
        <h2>¿Trabajamos juntos?</h2>
        <div class="pie-datos">
          <p>Si necesitas fotos, un cuadro, un fotomontaje o un diseño, escríbeme y lo conversamos.</p>
          <ul>
            <li><a href="https://wa.me/56987579330" target="_blank" rel="noopener"><span>WhatsApp</span>+56 9 8757 9330</a></li>
            <li><a href="mailto:victorsilvaolav@gmail.com"><span>Correo</span>victorsilvaolav@gmail.com</a></li>
            <li><a href="https://www.instagram.com/vso___1/" target="_blank" rel="noopener"><span>Instagram</span>@vso___1</a></li>
          </ul>
        </div>
        <div class="pie-fin"><img src="img/vso-simbolo.svg" alt="VSO" loading="lazy"><span>© <span data-anio>2026</span> Víctor Silva · Curicó, Chile</span></div>
      </div>`;
    if (location.hash === '#contacto') pie.scrollIntoView();
  }

  /* ---------- Aparecer al hacer scroll ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  const observar = (el) => io ? io.observe(el) : el.classList.add('visto');

  /* ---------- Comparador antes / después ---------- */
  function comparador(el) {
    const perilla = el.querySelector('.perilla');
    const rA = el.querySelector('.r-antes'), rD = el.querySelector('.r-despues');
    let p = 100, manual = false, quieto = 0, arrastrando = false;
    const quieta = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const poner = (v) => {
      p = Math.max(0, Math.min(100, v));
      el.style.setProperty('--p', p + '%');
      rA.style.opacity = p > 12 ? 1 : 0; rD.style.opacity = p < 88 ? 1 : 0;
      perilla.setAttribute('aria-valuenow', Math.round(100 - p));
    };
    const desdeX = (x) => { const r = el.getBoundingClientRect(); poner((x - r.left) / r.width * 100); };
    // Con mouse se arrastra de inmediato. Con el dedo se espera a ver hacia dónde va:
    // si se mueve de lado arrastra la línea; si se mueve hacia arriba o abajo es scroll y no se toca nada.
    let toque = null;
    const empezar = (e) => { arrastrando = true; manual = true; toque = null; try { el.setPointerCapture(e.pointerId); } catch (_) {} desdeX(e.clientX); };
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;   // el clic derecho no arrastra
      if (e.pointerType === 'touch') toque = { x: e.clientX, y: e.clientY };
      else empezar(e);
    });
    el.addEventListener('pointermove', (e) => {
      if (arrastrando) return desdeX(e.clientX);
      if (!toque) return;
      const dx = Math.abs(e.clientX - toque.x), dy = Math.abs(e.clientY - toque.y);
      if (dx > 8 && dx > dy) empezar(e);
      else if (dy > 8) toque = null;
    });
    el.addEventListener('pointerup', (e) => {
      if (toque) { manual = true; desdeX(e.clientX); }   // un toque corto también mueve la línea
      toque = null; arrastrando = false; quieto = performance.now();
    });
    el.addEventListener('pointercancel', () => { toque = null; arrastrando = false; quieto = performance.now(); });
    perilla.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); manual = true; quieto = performance.now(); poner(p + (e.key === 'ArrowLeft' ? -5 : 5)); }
    });
    // Animación automática tipo video: original → editada → original
    // cada tramo termina en t (ms) y va de "desde" a "hasta" (% de la línea)
    const ciclo = [[0], [1400, 100, 100], [3000, 100, 0], [5800, 0, 0], [7400, 0, 100]];
    const total = 7400; let t0 = null, visible = true;
    const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(el);
    function cuadro(t) {
      if (manual && !arrastrando && t - quieto > 4000) { manual = false; t0 = null; }
      if (!manual && visible && !quieta) {
        if (t0 === null) { // retoma desde la posición actual
          t0 = t - (p > 50 ? 0 : 3000);
        }
        const k = (t - t0) % total;
        for (let i = 1; i < ciclo.length; i++) {
          if (k <= ciclo[i][0]) {
            const [ta] = ciclo[i - 1], [tb, a, b] = ciclo[i];
            poner(a + (b - a) * ease((k - ta) / (tb - ta)));
            break;
          }
        }
      }
      requestAnimationFrame(cuadro);
    }
    poner(quieta ? 50 : 100);
    requestAnimationFrame(cuadro);
  }
  const htmlComparador = (c) => `
    <div class="comparador visor" aria-label="Comparación antes y después: ${c.titulo}">
      <img class="antes" src="${foto(c.antes)}" alt="${c.titulo}, foto original" draggable="false">
      <img class="despues" src="${foto(c.despues)}" alt="${c.titulo}, fotomontaje terminado" draggable="false">
      <span class="rotulo-img r-antes">Original</span><span class="rotulo-img r-despues">Editada</span>
      <span class="divisor"></span>
      <span class="perilla" role="slider" tabindex="0" aria-label="Deslizar para comparar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg>
      </span>
    </div>`;
  // Comparador escrito directo en la página: <div data-antes="ruta" data-despues="ruta" data-titulo="…" data-rotulo="Impresa">
  document.querySelectorAll('[data-antes]').forEach(box => {
    const d = box.dataset;
    box.innerHTML = htmlComparador({ antes: d.antes, despues: d.despues, titulo: d.titulo })
      .replace('>Editada<', `>${d.rotulo || 'Editada'}<`).replace(', fotomontaje terminado', ', terminada');
    comparador(box.firstElementChild);
  });
  // Dos ejemplos para elegir (fotografía express): se muestra un comparador y el otro queda oculto
  document.querySelectorAll('.express-elegir').forEach(g => {
    const cajas = [...g.parentElement.querySelectorAll('.express-comparar')];
    g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      cajas.forEach((c, i) => { c.hidden = i !== +b.dataset.ver; });
    }));
  });
  document.querySelectorAll('[data-comparador]').forEach(box => {
    const c = P.find(x => x.id === box.dataset.comparador);
    if (!c || !c.comparar) return;
    box.innerHTML = htmlComparador(c.comparar);
    comparador(box.firstElementChild);
  });

  /* ---------- Tarjetas de categoría (portada) ---------- */
  const lista = document.querySelector('.categorias');
  if (lista) {
    lista.innerHTML = FOTOGRAFIAS.map(c => c.fotos.length ? `
      <a class="tarjeta aparece" href="categoria.html?c=${c.id}">
        <div class="marco visor"><div class="recorte"><img src="${foto(c.portada || c.fotos[0].f)}" alt="" loading="lazy"></div></div>
        <div class="info"><h3>${c.titulo}</h3></div>
      </a>` : `
      <div class="tarjeta pronto aparece">
        <div class="marco visor"><div class="recorte"><span>Próximamente</span></div></div>
        <div class="info"><h3>${c.titulo}</h3><span class="cuenta">En proceso</span></div>
      </div>`).join('');
  }

  /* ---------- Fotos destacadas (carrusel de la portada) ---------- */
  // Se desliza con el dedo, con las flechas o arrastrando con el mouse. Tocar una foto la abre en grande.
  const riel = document.querySelector('.riel');
  if (riel) {
    const fotosD = [...riel.querySelectorAll('.destacada')];
    const lista = fotosD.map(b => ({ f: b.dataset.f, t: b.dataset.t }));
    const ant = document.querySelector('.carrusel-flecha.ant'), sig = document.querySelector('.carrusel-flecha.sig');
    const paso = () => Math.max(fotosD[0].offsetWidth, riel.clientWidth - fotosD[0].offsetWidth);
    const revisar = () => {
      ant.disabled = riel.scrollLeft < 4;
      sig.disabled = riel.scrollLeft + riel.clientWidth > riel.scrollWidth - 4;
    };
    ant.addEventListener('click', () => riel.scrollBy({ left: -paso() }));
    sig.addEventListener('click', () => riel.scrollBy({ left: paso() }));
    riel.addEventListener('scroll', revisar, { passive: true });
    addEventListener('resize', revisar); revisar();
    riel.addEventListener('keydown', (e) => {
      if (e.target !== riel) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); riel.scrollBy({ left: paso() }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); riel.scrollBy({ left: -paso() }); }
    });
    // Arrastrar con el mouse (con el dedo ya se desliza solo)
    let x0 = null, s0 = 0, movido = false;
    riel.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; x0 = e.clientX; s0 = riel.scrollLeft; movido = false; });
    addEventListener('pointermove', (e) => {
      if (x0 === null) return;
      const d = e.clientX - x0;
      if (!movido && Math.abs(d) > 6) { movido = true; riel.classList.add('arrastrando'); }
      if (movido) riel.scrollLeft = s0 - d;
    });
    addEventListener('pointerup', () => {
      if (x0 === null) return;
      x0 = null;
      setTimeout(() => { movido = false; }, 0);   // el clic del arrastre llega antes; después ya no cuenta
      if (movido) {
        // al soltar, se acomoda en la foto más cercana
        const s = riel.scrollLeft; riel.classList.remove('arrastrando'); riel.scrollLeft = s;
        const w = fotosD[1] ? fotosD[1].offsetLeft - fotosD[0].offsetLeft : fotosD[0].offsetWidth;
        riel.scrollTo({ left: Math.round(s / w) * w });
      }
    });
    fotosD.forEach((b, k) => b.addEventListener('click', (e) => {
      if (movido) { e.preventDefault(); movido = false; return; }   // fue un arrastre, no un clic
      abrirVisor(lista, k);
    }));
  }

  /* ---------- Cinta de colegios (Experiencia) ---------- */
  // Se mueve sola, y además se maneja: arrastrando con el clic (o el dedo) o con las flechas.
  // La rueda del mouse no la mueve ni se traba en ella: sigue bajando la página.
  const cinta = document.querySelector('.cinta');
  if (cinta) {
    const rielC = cinta.querySelector('.cinta-riel'), grupoC = cinta.querySelector('.cinta-grupo');
    const flechasC = document.querySelector('.cinta-flechas');
    const quieto = matchMedia('(prefers-reduced-motion: reduce)');
    let ancho = 0, x = 0, vel = 0, destino = null, toma = null, encima = false, foco = false, visible = false, antes = 0;
    cinta.classList.add('manejable'); flechasC.hidden = false;
    // Los colegios con fotos (js/colegios.js) se pueden tocar: su insignia pasa a ser un botón
    cinta.querySelectorAll('.cinta-grupo ul li').forEach(li => {
      const id = li.dataset.colegio;
      const n = ((window.COLEGIOS || {})[id] || []).length;
      if (!n) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ver-colegio'; b.dataset.colegio = id;
      b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'fotos-colegio');
      b.append(...li.childNodes);
      if (li.closest('[aria-hidden]')) b.tabIndex = -1;
      li.append(b);
    });
    let arrastro = false;
    cinta.addEventListener('click', (e) => {
      const b = e.target.closest('.ver-colegio');
      if (arrastro) { arrastro = false; return; }   // fue un arrastre, no un clic
      if (b) b.getAttribute('aria-expanded') === 'true' ? cerrarFotos() : abrirFotos(b);
    });
    // Fotos del colegio elegido: se abren en cuadritos bajo la cinta, y cada cuadrito se abre en grande
    const panel = document.querySelector('.fotos-colegio');
    let elegido = null;
    const marcar = (id) => cinta.querySelectorAll('.ver-colegio').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.colegio === id)));
    function abrirFotos(b) {
      const fotosC = window.COLEGIOS[b.dataset.colegio], nombre = b.querySelector('.nombre').textContent;
      elegido = b; marcar(b.dataset.colegio);
      panel.innerHTML = `
        <div class="fotos-colegio-cabeza">
          <h3>${nombre}</h3><span>${fotosC.length} ${fotosC.length === 1 ? 'foto' : 'fotos'}</span>
          <button type="button" class="cerrar-fotos">Cerrar</button>
        </div>
        <div class="cuadritos">${fotosC.map((f, k) => `<button type="button" class="ev" data-k="${k}" aria-label="Ver en grande la foto ${k + 1}: ${f.t}"><span class="foto"><img src="fotos/${f.f.replace(/([^/]+)$/, 'mini/$1')}.jpg" alt="" loading="lazy"></span></button>`).join('')}</div>`;
      panel.hidden = false;
      panel.focus({ preventScroll: true });
      // si los cuadritos quedan fuera de la pantalla, la página baja hasta que se vean junto con la cinta
      if (panel.getBoundingClientRect().top > innerHeight * .45) document.querySelector('.colegios').scrollIntoView({ block: 'start' });
    }
    function cerrarFotos() {
      panel.hidden = true; panel.innerHTML = ''; marcar(null);
      if (elegido) elegido.focus({ preventScroll: true });
    }
    panel.addEventListener('click', (e) => {
      if (e.target.closest('.cerrar-fotos')) return cerrarFotos();
      const q = e.target.closest('[data-k]');
      if (q) abrirVisor(window.COLEGIOS[elegido.dataset.colegio], +q.dataset.k);
    });
    // Con el teclado: la cinta se corre para que la insignia elegida quede a la vista
    cinta.addEventListener('focusin', (e) => {
      cinta.scrollLeft = 0;
      if (!e.target.matches('.ver-colegio:focus-visible') || toma) return;
      vel = 0; destino = Math.min(0, 60 - (e.target.getBoundingClientRect().left - rielC.getBoundingClientRect().left));
      foco = true;
    });
    cinta.addEventListener('focusout', () => { foco = false; });
    const medir = () => {
      ancho = grupoC.offsetWidth;
      // en pantallas muy anchas hacen falta más copias para que nunca quede un hueco
      while (ancho && rielC.children.length < 8 && ancho * (rielC.children.length - 1) < cinta.clientWidth) rielC.append(rielC.lastElementChild.cloneNode(true));
    };
    const poner = () => {
      if (!ancho) return;
      const v = Math.floor(x / ancho) + 1;   // x siempre queda entre -ancho y 0: la vuelta no se nota
      if (v) { x -= v * ancho; if (destino !== null) destino -= v * ancho; if (toma) toma.x -= v * ancho; }
      rielC.style.transform = `translate3d(${x}px,0,0)`;
    };
    const cuadro = (t) => {
      if (!visible) return;
      const dt = Math.min(50, t - antes) / 1000; antes = t;
      if (!toma) {
        if (destino !== null) {
          x += (destino - x) * (quieto.matches ? 1 : 1 - Math.exp(-9 * dt));
          if (Math.abs(destino - x) < .5) { x = destino; destino = null; }
        } else if (Math.abs(vel) > 12 && !quieto.matches) { x += vel * dt; vel *= Math.exp(-3.5 * dt); }   // sigue un poco al soltarla
        else if (!encima && !foco && !quieto.matches) x -= ancho / 107 * dt;
        poner();
      }
      requestAnimationFrame(cuadro);
    };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting === visible) return;
      visible = e.isIntersecting;
      if (visible) { medir(); antes = performance.now(); requestAnimationFrame(cuadro); }
    }).observe(cinta);
    addEventListener('resize', medir);
    cinta.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') encima = true; });
    cinta.addEventListener('pointerleave', () => { encima = false; });
    cinta.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      toma = { id: e.pointerId, px: e.clientX, x, ux: e.clientX, ut: e.timeStamp };
      vel = 0; destino = null; arrastro = false;
    });
    cinta.addEventListener('pointermove', (e) => {
      if (!toma || e.pointerId !== toma.id) return;
      if (e.buttons === 0) return soltar(e);   // soltó fuera de la cinta: no sigue al mouse
      if (!arrastro) {
        if (Math.abs(e.clientX - toma.px) < 6) return;
        arrastro = true; cinta.setPointerCapture(e.pointerId); cinta.classList.add('arrastrando');
      }
      const dt = (e.timeStamp - toma.ut) / 1000;
      if (dt > 0) { vel = .6 * (e.clientX - toma.ux) / dt + .4 * vel; toma.ux = e.clientX; toma.ut = e.timeStamp; }
      x = toma.x + e.clientX - toma.px; poner();
    });
    const soltar = (e) => {
      if (!toma || e.pointerId !== toma.id) return;
      if (e.timeStamp - toma.ut > 90) vel = 0;   // la dejó quieta antes de soltarla
      vel = Math.max(-1200, Math.min(1200, vel));
      toma = null; cinta.classList.remove('arrastrando');
      setTimeout(() => { arrastro = false; }, 0);
    };
    cinta.addEventListener('pointerup', soltar);
    cinta.addEventListener('pointercancel', soltar);
    const pasoC = (s) => {
      const li = grupoC.querySelector('ul li'), w = li.offsetWidth + parseFloat(getComputedStyle(li).marginRight);
      vel = 0; destino = (destino === null ? x : destino) + s * w * Math.max(1, Math.min(4, Math.floor(cinta.clientWidth / w) - 1));
    };
    flechasC.querySelector('.ant').addEventListener('click', () => pasoC(1));
    flechasC.querySelector('.sig').addEventListener('click', () => pasoC(-1));
  }

  /* ---------- Página de categoría ---------- */
  if (document.body.dataset.pagina === 'categoria') {
    const i = Math.max(0, P.findIndex(x => x.id === catActual));
    const c = P[i];
    document.title = `${c.titulo} · Víctor Silva`;
    const port = c.portada || (c.fotos[0] && c.fotos[0].f);
    const portada = document.querySelector('.portada-cat');
    portada.innerHTML = `
      ${port ? `<div class="fondo" style="background-image:url('${foto(port)}')"></div>` : ''}
      <div class="contenedor">
        <div>
          <a class="volver" href="${NO_FOTOGRAFIA.includes(c.id) ? 'index.html' : 'fotografias.html'}">← ${NO_FOTOGRAFIA.includes(c.id) ? 'Inicio' : 'Fotografías'}</a>
          <h1>${c.titulo}</h1>
          <p>${c.bajada}</p>
          ${c.fotos.length ? `<a class="boton" href="#galeria">Ver galería ${flecha}</a>` : ''}
        </div>
        ${port ? `<div class="foto visor"><img src="${foto(port)}" alt="${c.titulo}"></div>` : ''}
      </div>`;
    const gal = document.querySelector('#galeria .contenedor');
    let html = '';
    // Fundamento del proyecto (js/fundamentos.js): el porqué y una ficha corta, antes de las fotos
    const fu = (window.FUNDAMENTOS || {})[c.id];
    if (fu) html += `
      <div class="fundamento aparece">
        <div>
          <span class="etiqueta">Sobre este proyecto</span>
          <p class="mano nota-fundamento">por qué lo hice</p>
        </div>
        <div>
          <p>${fu.texto}</p>
          ${fu.ficha && fu.ficha.length ? `<dl class="ficha">${fu.ficha.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}
        </div>
      </div>`;
    if (c.comparar) html += `
      <div class="bloque-comparar aparece">
        <div>
          <span class="etiqueta">Antes y después</span>
          <h2 class="titulo-seccion">${c.comparar.titulo}</h2>
          <p class="texto-suave">En la foto original hay una cortina verde, una camisa y un globo azul. En Photoshop metí un cielo con nubes dentro del globo, convertí la cortina en un paisaje y agregué las aves. Arrastra la línea para comparar.</p>
        </div>
        <div data-comp></div>
      </div>`;
    // Cuadros de generación: la historia de mis cuadros, de 1998 a hoy, antes de la galería
    if (c.id === 'cuadros-de-generacion') html += `
      <div class="linea-tiempo cat-tiempo aparece">
        <h2 class="titulo-seccion">De mi cuadro de kínder a mis diseños</h2>
        <ol class="tiempo">
        <li><figure><img src="img/cuadros/1998.jpg" alt="Mi cuadro de kínder de 1998 en la Escuela España, con marco burdeo" width="1100" height="812" loading="lazy"><figcaption><b>1998</b>Este es mi cuadro de kínder en la Escuela España: dos fotos de 13 × 18 pegadas en cartulina y un marco burdeo. Crecí rodeado de cuadros como este.</figcaption></figure></li>
        <li><figure><img src="img/cuadros/2005.jpg" alt="Mi primer diseño: mosaico de nivel medio mayor del Centro Verbum, con retratos en óvalo" width="1100" height="815" loading="lazy"><figcaption><b>2005</b>Mi primer diseño, un mosaico con cada niño recortado en óvalo y su nombre abajo. Le faltan detalles, pero aquí empezó todo.</figcaption></figure></li>
        <li><figure><img src="img/cuadros/2025.jpg" alt="Cuadro de octavo básico de 2025" width="825" height="1100" loading="lazy"><figcaption><b>2025</b>Aquí el retrato ya ocupa toda la imagen y la lista del curso va encima, en letra blanca con sombra.</figcaption></figure></li>
        <li class="actual"><figure><img src="img/cuadros/3d/impresion-1.jpg" alt="Cuadro de cuarto medio de 2026" width="1000" height="1600" loading="lazy"><figcaption><b>2026</b>Mi diseño de ahora: azul noche, un filete dorado y letra serif, con el retrato, las fotos del curso y la lista ordenados en una grilla.</figcaption></figure></li>
      </ol>
      </div>`;
    // Estrellas y luna: una foto en alta dividida en 4 partes (fotos/estrellas-y-luna/de-cerca/parte-1..4.jpg)
    const CERCA = ['arriba a la izquierda', 'arriba a la derecha', 'abajo a la izquierda', 'abajo a la derecha']
      .map((t, n) => ({ f: `estrellas-y-luna/de-cerca/parte-${n + 1}`, t: `Cielo en 4 partes · ${n + 1} de 4, ${t}` }));
    if (c.id === 'estrellas-y-luna') html += `
      <div class="de-cerca aparece">
        <div>
          <span class="etiqueta">Mírala de cerca</span>
          <h2 class="titulo-seccion">Un cielo en cuatro partes</h2>
          <p class="texto-suave">Esta foto tiene tantas estrellas que en una pantalla chica se pierden. Por eso la dividí en cuatro: toca una parte para verla en grande, con todo su detalle. Arriba a la izquierda está la Gran Nube de Magallanes.</p>
          <p class="mano nota-cerca">toca una parte</p>
        </div>
        <div class="cuartos" role="group" aria-label="La foto del cielo dividida en cuatro partes">
          ${CERCA.map((p, n) => `<button data-cerca="${n}" aria-label="Ver en grande la parte ${n + 1}, ${p.t.split(', ')[1]}"><img src="${foto(p.f)}" alt="" loading="lazy"><span class="n">${n + 1}</span></button>`).join('')}
        </div>
      </div>`;
    // Fotos combinadas (js/grupos.js): las parecidas van juntas en un montón; al tocarlo se abren todas
    const grupos = ((window.GRUPOS || {})[c.id] || []).map(g => ({ titulo: g.titulo, detalle: g.detalle, fotos: g.fotos.map(n => ({ f: n[0] === '/' ? n.slice(1) : `${c.id}/${n}`, t: g.titulo })) }));
    const enGrupo = new Set(grupos.flatMap(g => g.fotos.map(f => f.f)));
    let sueltas = c.fotos.filter(f => !enGrupo.has(f.f));
    // Cuadros de graduación: todos, horizontales o verticales
    if (c.id === 'cuadros-de-generacion') {
      const esH = (f) => (window.HORIZONTALES || []).includes(f.f.split('/').pop());
      const base = 'categoria.html?c=cuadros-de-generacion', filtros = [['', 'Todos'], ['horizontal', 'Horizontales'], ['vertical', 'Verticales']];
      if (formato === 'horizontal' || formato === 'vertical') sueltas = sueltas.filter(f => esH(f) === (formato === 'horizontal'));
      html += `<nav class="filtros" id="cuadros" aria-label="Formato del cuadro">${filtros.map(([v, t]) => `<a href="${base}${v ? '&formato=' + v : ''}#cuadros"${v === (formato || '') ? ' aria-current="true"' : ''}>${t}</a>`).join('')}</nav>`;
    }
    if (grupos.length) html += `
      <div class="grupos">${grupos.map((g, n) => `
        <figure class="grupo aparece">
          <button data-g="${n}" aria-label="${g.titulo}: ver las ${g.fotos.length} fotos">
            <span class="pila">${g.fotos.slice(0, 3).map((f, j) => `<img class="capa-${j}" src="${foto(f.f)}" alt="" loading="lazy">`).reverse().join('')}</span>
          </button>
          <figcaption><b>${g.titulo}</b>${g.detalle ? `<span class="detalle">${g.detalle}</span>` : ''}</figcaption>
        </figure>`).join('')}
      </div>`;
    const figura = (f, k) => `
          <figure class="aparece"><button class="visor" data-k="${k}" aria-label="Ver foto ${k + 1} en grande"><img src="${foto(f.f)}" alt="${f.t || c.titulo + ' ' + (k + 1)}" loading="lazy"></button>${f.t ? `<figcaption>${f.t}</figcaption>` : ''}</figure>`;
    // Fotos "juntas": cada par va en una fila, una al lado de la otra, antes de la galería
    const pares = {};
    sueltas.forEach((f, k) => { if (f.par !== undefined) (pares[f.par] = pares[f.par] || []).push(figura(f, k)); });
    html += Object.values(pares).map(p => `<div class="juntas">${p.join('')}</div>`).join('');
    html += sueltas.length
      ? `<div class="galeria">${sueltas.map((f, k) => f.par === undefined ? figura(f, k) : '').join('')}</div>`
      : grupos.length ? '' : `<p class="vacio">Esta categoría está en proceso. Pronto habrá fotos aquí.</p>`;
    gal.innerHTML = html;
    if (formato) requestAnimationFrame(() => document.querySelector('.filtros')?.scrollIntoView());
    const comp = gal.querySelector('[data-comp]');
    if (comp) { comp.innerHTML = htmlComparador(c.comparar); comparador(comp.firstElementChild); }
    gal.querySelectorAll('[data-cerca]').forEach(b => b.addEventListener('click', () => abrirVisor(CERCA, +b.dataset.cerca)));
    gal.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => abrirVisor(grupos[+b.dataset.g].fotos, 0)));
    gal.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => abrirVisor(sueltas.map(f => ({ f: f.f, t: f.t || c.titulo })), +b.dataset.k)));

    const ant = P[(i - 1 + P.length) % P.length], sig = P[(i + 1) % P.length];
    document.querySelector('.navegacion-cat').innerHTML = `
      <a href="categoria.html?c=${ant.id}"><small>← Proyecto anterior</small><b>${ant.titulo}</b></a>
      <a href="categoria.html?c=${sig.id}"><small>Proyecto siguiente →</small><b>${sig.titulo}</b></a>`;
  }

  /* ---------- Visor de fotos (lightbox) ---------- */
  let vis, fotosV = [], kV = 0, ultimoFoco = null;
  function crearVisor() {
    vis = document.createElement('div');
    vis.className = 'visor-fotos'; vis.setAttribute('role', 'dialog'); vis.setAttribute('aria-modal', 'true'); vis.setAttribute('aria-label', 'Foto ampliada');
    vis.innerHTML = `
      <div class="barra"><span class="contador"></span><button class="cerrar">Cerrar ✕</button></div>
      <div class="centro">
        <img alt="">
        <button class="flecha ant" aria-label="Foto anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="flecha sig" aria-label="Foto siguiente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
      <div class="titulo"></div>`;
    document.body.appendChild(vis);
    vis.querySelector('.cerrar').onclick = cerrarVisor;
    vis.querySelector('.ant').onclick = () => mover(-1);
    vis.querySelector('.sig').onclick = () => mover(1);
    vis.querySelector('.centro').addEventListener('click', (e) => { if (e.target.classList.contains('centro')) cerrarVisor(); });
    let x0 = null;
    // Con dos dedos (zoom) o con la pantalla acercada, mover el dedo es para mirar: no cambia de foto
    const acercada = () => !!window.visualViewport && visualViewport.scale > 1.01;
    vis.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 && !acercada() ? e.touches[0].clientX : null; }, { passive: true });
    vis.addEventListener('touchend', (e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) mover(d < 0 ? 1 : -1); x0 = null; });
    document.addEventListener('keydown', (e) => {
      if (!vis.classList.contains('abierto')) return;
      if (e.key === 'Escape') cerrarVisor();
      if (e.key === 'ArrowLeft') mover(-1);
      if (e.key === 'ArrowRight') mover(1);
    });
  }
  function pintar() {
    const f = fotosV[kV];
    const img = vis.querySelector('.centro img');
    img.src = foto(f.f); img.alt = f.t;
    vis.querySelector('.titulo').textContent = f.t;
    vis.querySelector('.contador').textContent = `${String(kV + 1).padStart(2, '0')} / ${String(fotosV.length).padStart(2, '0')}`;
    vis.querySelectorAll('.flecha').forEach(b => b.hidden = fotosV.length < 2);
  }
  function abrirVisor(lista, k) {
    if (!vis) crearVisor();
    fotosV = lista; kV = k; ultimoFoco = document.activeElement; pintar();
    vis.classList.add('abierto'); document.body.style.overflow = 'hidden';
    vis.querySelector('.cerrar').focus();
  }
  function cerrarVisor() { vis.classList.remove('abierto'); document.body.style.overflow = ''; if (ultimoFoco) ultimoFoco.focus(); }
  function mover(d) { kV = (kV + d + fotosV.length) % fotosV.length; pintar(); }

  /* ---------- Grupos de fotos sueltas que se abren en grande (Experiencia: fotos de eventos) ---------- */
  document.querySelectorAll('[data-galeria]').forEach(g => {
    const bs = [...g.querySelectorAll('[data-f]')];
    const lista = bs.map(b => ({ f: b.dataset.f, t: b.dataset.t || '' }));
    bs.forEach((b, k) => b.addEventListener('click', () => abrirVisor(lista, k)));
  });

  document.querySelectorAll('.aparece').forEach(observar);
  const anio = document.querySelector('[data-anio]'); if (anio) anio.textContent = new Date().getFullYear();
})();
