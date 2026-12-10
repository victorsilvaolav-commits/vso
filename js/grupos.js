/* Fotos "combinadas": dentro de una categoría, las fotos parecidas se juntan en un montón.
   Se ve una sola foto (la primera de la lista) con las otras asomándose detrás; al tocarla se abren todas en grande.

   - GRUPOS[categoría] = lista de montones. Cada foto se escribe con su nombre dentro de fotos/<categoría>/, sin .jpg.
     La primera foto de cada lista es la que se ve arriba del montón.
   - Las fotos que no están en ningún montón siguen saliendo sueltas, como antes.
   - EXTRA[categoría] = fotos nuevas que se suman a una categoría sin tocar js/datos.js (que se genera con un script). */
/* - ORDEN, TITULOS y BAJADAS ordenan y nombran las categorías sin tocar js/datos.js.
   - UNIR[a] = b mete las fotos de la categoría a dentro de b (la dirección antigua sigue funcionando).
   - Una foto de otra categoría se escribe con / adelante: '/planta-y-agua/gota-sobre-hoja-1'. */
window.ORDEN = ['naturaleza', 'animales', 'estrellas-y-luna', 'matrimonios', 'conciertos', 'marchas', 'ciudad-y-arquitectura', 'cuadros-de-generacion', 'fotomontajes'];
window.TITULOS = { 'estrellas-y-luna': 'Universo', 'marchas': 'Fotografía de calle', 'cuadros-de-generacion': 'Cuadros de graduación' };
window.BAJADAS = { 'naturaleza': 'Paisajes, árboles, hojas y gotas, con la luz que va cambiando durante el día.' };
window.UNIR = { 'planta-y-agua': 'naturaleza' };
// Cuadros de graduación: los que no están en esta lista son verticales
window.HORIZONTALES = ['09-licenciatura-horizontal', '11-graduacion-horizontal'];

// FUERA[categoría] = fotos que no se muestran en esa categoría (siguen en fotos/, sin tocar js/datos.js).
// Los recuerdos 20 × 30 de licenciatura son de la fotografía express, no cuadros: están en fotografia-express.html
window.FUERA = {
  'cuadros-de-generacion': ['04-licenciatura-retrato', '05-licenciatura-marco-azul'],
  'naturaleza': ['17872448915134098'],   // la abeja: ahora está en Animales › Abejas
  'fotomontajes': ['04-espejo-chaqueta'],
  // Fotografía de calle: fuera las que tienen el logo antiguo (photography_urban_victor). Las 5 primeras tienen
  // su versión nueva sin logo en EXTRA (calle-IMG_…); las otras no tienen exportación nueva todavía.
  'marchas': ['17854926185265870', '17901695290628261', '17869005005141478', '17940012406404035', '18033648193285841',
              '17842331648466766', '17844820544386477', '17853717977289856', '17858918798195186', '17862707099162370',
              '17870037596018019', '17897136385626492', '17897377747578715', '18168430750052830']
};

// TEXTOS['categoría/foto'] = nombre que sale debajo de la foto (reemplaza al de js/datos.js)
window.TEXTOS = {
  '06-mascara-galaxia': 'Cada mente, un universo',
  'fotomontajes/sin-rostro': 'Fantasma sin cabeza'
};

window.EXTRA = {
  'estrellas-y-luna': ['de-cerca/cielo-completo', 'IMG_4466-3', 'via-lactea-horizontal', 'via-lactea-diagonal', 'via-lactea-vertical', 'cielo-sobre-el-pueblo'],
  'animales': ['17872448915134098'],
  'fotomontajes': ['sin-rostro'],
  // Fotografía de calle: exportaciones nuevas, sin logo (Desktop/gonzalo/Exportación sin título)
  'marchas': ['calle-IMG_2095', 'calle-IMG_3656', 'calle-IMG_4027', 'calle-IMG_1411', 'calle-IMG_4700',
              'calle-IMG_0033', 'calle-IMG_0701', 'calle-IMG_1949', 'calle-IMG_7099']
};

window.GRUPOS = {
  'naturaleza': [
    { titulo: 'Gotas', fotos: ['/planta-y-agua/18081318109260590', '/planta-y-agua/gota-sobre-hoja-1', '/planta-y-agua/gota-sobre-hoja-2', '/planta-y-agua/17907223363824076', '/planta-y-agua/17858790044512126', '/planta-y-agua/17870772513265391', '/planta-y-agua/17874811847399868', '/planta-y-agua/17861226491467422'] },
    { titulo: 'Plantas', fotos: ['/planta-y-agua/17842586915610245', '/planta-y-agua/17897907584062530', '/planta-y-agua/18361534159178724', '/planta-y-agua/18168754774135040'] },
    { titulo: 'Cielos', fotos: ['17909546533840902', '17921386117492223', 'nube-naranja-atardecer', '17926805029796021'] }
  ],
  'estrellas-y-luna': [
    { titulo: 'Las estrellas', fotos: ['via-lactea-horizontal', '18105486979207280', 'via-lactea-diagonal', 'via-lactea-vertical', 'de-cerca/cielo-completo', '18175778587002262', '18091365019527219', '17908517093438538', '17932374104057846'] },
    { titulo: 'Estrellas sobre el pueblo', fotos: ['cielo-sobre-el-pueblo', '17900400832765119', '17881453529351249'] },
    // Las fases: solo la luna sobre fondo negro, de la más delgada a la llena
    { titulo: 'Fases de la luna', fotos: ['18142533457114535', '17939011180673960', 'IMG_4466-3', '17867706734266398', '17997798665226784', '18040015615284034'] },
    // La luna con algo más en la foto: cerros, ramas, nubes o un planeta al lado
    { titulo: 'La luna en el paisaje', fotos: ['18181964785071664', '18057805906742002', '17919423989058910', '17961303803038928', '17967306703404131', '18197498002038032'] },
    { titulo: 'Eclipses', fotos: ['17998935712445946', '18018333131563531'] }
  ],
  'animales': [
    { titulo: 'Abejas', fotos: ['18092450149758296', '17872448915134098', '17900119354671143', '18120675064194060', '18137999857088075', '18181301443049705'] },
    { titulo: 'Gatos', fotos: ['17906070361861797', '18043956958975744', '18230718466027203', '18173219533184315'] },
    { titulo: 'Arañas', fotos: ['17858092010621560', '18240560320066581', '17888278853428711'] }
  ],
  // Un montón por cada matrimonio. 'detalle' = lugar y fecha, sale debajo del título (es opcional)
  'matrimonios': [
    { titulo: 'Matrimonio Matus', detalle: 'Centro de Eventos Área 51 · septiembre de 2026', fotos: ['36-matrimonio-novios-bailando', '34-matrimonio-brindis', '35-matrimonio-baile-pista', '37-matrimonio-grupo-jardin'] },
    { titulo: 'Matrimonio de noche', fotos: ['29-matrimonio-foto-grupal', '31-matrimonio-libreta-pareja', '28-matrimonio-fiesta-novio'] },
    { titulo: 'Ceremonia bajo el arco', fotos: ['32-matrimonio-altar-jardin', '33-matrimonio-libreta-registro'] },
    { titulo: 'Ceremonia en el campo', fotos: ['30-matrimonio-ceremonia-campo'] }
  ]
};
