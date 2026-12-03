/* CUADROS DE GENERACIÓN · cuadros 3D con el modelo real del marco de pino (hechos en Blender).
   Cada miniatura elige un marco (data-cuadro: vertical, horizontal o 20x30) y el diseño impreso (data-diseno).
   Si el marco es el mismo, solo se cambia la impresión; si no, se carga el otro modelo.
   El visor (~270 KB) y cada modelo (~650 KB) se piden solo cuando hacen falta.
   Modelos e impresiones: fotos/cuadro3d/vso (preparar.py y cuadros_vso.py). */
(function () {
  const mv = document.getElementById('cuadro3d');
  if (!mv) return;
  const botones = [...document.querySelectorAll('.cuadros-miniaturas button')];
  const detalle = document.getElementById('cuadroDetalle');
  const V = '?v=6';   // subirlo al regenerar modelos o impresiones
  const CARPETA = 'img/cuadros/3d/';

  // Distancia de la cámara y diseño que ya viene dentro de cada modelo
  const CUADROS = {
    'vertical': { lejos: '1.42m', trae: 'cuarto-medio' },
    'horizontal': { lejos: '1.62m', trae: 'licenciatura-horizontal' },
    '20x30': { lejos: '1.04m', trae: 'kinder-20x30' }
  };

  // Abierta con doble clic (file://) el navegador no deja leer los .glb ni las impresiones:
  // se usa una copia que va dentro de img/cuadros/3d/solo-local.js
  const LOCAL = location.protocol === 'file:';
  const urlModelo = id => LOCAL ? window.CUADRO3D_LOCAL['cuadro-' + id] : CARPETA + 'cuadro-' + id + '.glb' + V;
  const urlDiseno = d => LOCAL ? window.CUADRO3D_LOCAL['impresion-' + d] : CARPETA + 'impresion-' + d + '.jpg' + V;

  let elegido = botones.find(b => b.getAttribute('aria-pressed') === 'true') || botones[0];
  let modelo = null;     // el marco pedido al visor
  let cargado = null;    // el marco que el visor ya tiene listo
  let impreso = null;    // el diseño que se ve en ese marco
  let turno = 0;         // si algo llega tarde, no pisa lo último que se eligió

  function pedirModelo(id) {
    modelo = id;
    cargado = null;
    mv.setAttribute('src', urlModelo(id));
  }

  async function mostrar() {
    const mio = ++turno;
    const { cuadro, diseno } = elegido.dataset;
    if (modelo !== cuadro) {
      mv.classList.add('cambiando');            // se desvanece mientras llega el otro marco
      await new Promise(r => setTimeout(r, 220));
      if (mio !== turno) return;
      pedirModelo(cuadro);                      // al cargar, 'load' vuelve a llamar a mostrar()
      return;
    }
    if (cargado !== cuadro) return;
    if (impreso !== diseno) {
      try {
        const tex = await mv.createTexture(urlDiseno(diseno), 'image/jpeg');
        if (mio !== turno) return;
        mv.model.getMaterialByName('Impresion').pbrMetallicRoughness.baseColorTexture.setTexture(tex);
        impreso = diseno;
      } catch (e) { if (mio !== turno) return; }   // sin conexión: queda el diseño anterior
    }
    mv.classList.remove('cambiando');
  }

  const alCargar = e => {
    // si se eligió otro marco mientras cargaba este, se ignora y se espera el nuevo
    if (e.detail && e.detail.url && e.detail.url !== urlModelo(modelo)) return;
    cargado = modelo;
    impreso = CUADROS[modelo].trae;
    mv.setAttribute('camera-orbit', '-24deg 86deg ' + CUADROS[modelo].lejos);
    if (mv.jumpCameraToGoal) mv.updateComplete.then(() => mv.jumpCameraToGoal());
    mostrar();
  };
  mv.addEventListener('load', alCargar);
  mv.addEventListener('error', () => mv.classList.remove('cambiando'));

  const cargarVisor = () => {
    if (document.getElementById('mvScript')) return;
    const s = document.createElement('script');
    s.type = 'module'; s.id = 'mvScript';
    s.src = 'https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js';
    const partir = () => { pedirModelo(elegido.dataset.cuadro); document.head.append(s); };
    if (!LOCAL) return partir();
    const d = document.createElement('script');
    d.src = CARPETA + 'solo-local.js';
    d.onload = partir;
    document.head.append(d);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { cargarVisor(); io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(mv);
  } else cargarVisor();

  botones.forEach(b => b.addEventListener('click', () => {
    if (b === elegido) return;
    elegido = b;
    botones.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    detalle.innerHTML = '<b></b><span></span>';
    detalle.firstChild.textContent = b.dataset.nombre;
    detalle.lastChild.textContent = b.dataset.medida;
    mv.setAttribute('alt', 'Cuadro en 3D: ' + b.dataset.nombre + ', ' + b.dataset.medida);
    if (modelo) mostrar();
  }));
})();
