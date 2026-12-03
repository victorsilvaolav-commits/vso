/* FOTOS DE CADA COLEGIO: se abren al tocar su insignia en la cinta de "Colegios con los que trabajo".
   La clave es el nombre de la insignia (img/colegios/<clave>.jpg) o el data-colegio de su círculo en index.html.
   f = ruta dentro de fotos/ (sin .jpg; la miniatura va en la subcarpeta mini/ con el mismo nombre), t = texto que sale abajo.
   Un colegio que no está aquí, o sin fotos, muestra solo su insignia. Para sacar una foto basta borrar su línea.
   Aquí solo van fotos de adultos: no agregar fotos donde aparezcan menores sin autorización. */
window.COLEGIOS = {
  'administracion-y-comercio': [
    { f: 'colegios/administracion-y-comercio-01', t: 'Titulación · Escuela de Administración y Comercio' },
    { f: 'colegios/administracion-y-comercio-02', t: 'Titulación · Escuela de Administración y Comercio' },
    { f: 'colegios/administracion-y-comercio-03', t: 'Titulación · Escuela de Administración y Comercio' },
    { f: 'colegios/administracion-y-comercio-08', t: 'Titulación · Escuela de Administración y Comercio' },
    { f: 'colegios/administracion-y-comercio-12', t: 'Titulación · Escuela de Administración y Comercio' },
    { f: 'colegios/administracion-y-comercio-13', t: 'Titulación · Escuela de Administración y Comercio' }
  ],
  'el-boldo': [
    { f: 'colegios/el-boldo-01', t: 'Licenciatura · Colegio El Boldo' }
  ],
  'el-pilar': [
    { f: 'colegios/05-equipo-de-sonido', t: 'Muestra folclórica · Colegio Hispano Chileno El Pilar · septiembre de 2026' }
  ],
  'nuestra-senora-del-carmen': [
    { f: 'colegios/nuestra-senora-del-carmen-01', t: 'Fiestas Patrias · Colegio Nuestra Señora del Carmen' }
  ],
  'san-agustin': [
    { f: 'colegios/san-agustin-01', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-02', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-03', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-04', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-05', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-06', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-07', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-08', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-09', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-10', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-11', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-12', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-13', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-14', t: 'Investidura · CFT San Agustín' },
    { f: 'colegios/san-agustin-15', t: 'Investidura · CFT San Agustín' }
  ],
  'politecnico-curico': [
    { f: 'colegios/01-discurso', t: 'Licenciatura · Liceo Politécnico Curicó · noviembre de 2026' },
    { f: 'colegios/politecnico-curico-09', t: 'Titulación · Liceo Politécnico Curicó' },
    { f: 'colegios/politecnico-curico-10', t: 'Titulación · Liceo Politécnico Curicó' },
    { f: 'colegios/politecnico-curico-11', t: 'Titulación · Liceo Politécnico Curicó' },
    { f: 'colegios/politecnico-curico-13', t: 'Titulación · Liceo Politécnico Curicó' },
    { f: 'colegios/politecnico-curico-14', t: 'Titulación · Liceo Politécnico Curicó' },
    { f: 'colegios/politecnico-curico-15', t: 'Titulación · Liceo Politécnico Curicó' }
  ],
  'simon-bolivar': [
    { f: 'colegios/simon-bolivar-01', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-02', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-03', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-04', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-05', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-06', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-07', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-08', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-09', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-10', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-11', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-12', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-13', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-14', t: 'Titulación 2026 · Liceo Simón Bolívar' },
    { f: 'colegios/simon-bolivar-15', t: 'Titulación 2026 · Liceo Simón Bolívar' }
  ],
  'juan-terrier': [
    { f: 'colegios/juan-terrier-01', t: 'Licenciatura · Politécnico Juan Terrier Dailly' },
    { f: 'colegios/juan-terrier-10', t: 'Titulación 2026 · Politécnico Juan Terrier Dailly' },
    { f: 'colegios/juan-terrier-11', t: 'Titulación 2026 · Politécnico Juan Terrier Dailly' },
    { f: 'colegios/juan-terrier-12', t: 'Titulación 2026 · Politécnico Juan Terrier Dailly' },
    { f: 'colegios/juan-terrier-13', t: 'Titulación 2026 · Politécnico Juan Terrier Dailly' },
    { f: 'colegios/juan-terrier-14', t: 'Titulación 2026 · Politécnico Juan Terrier Dailly' },
    { f: 'colegios/juan-terrier-15', t: 'Titulación 2026 · Politécnico Juan Terrier Dailly' }
  ],
  'santa-marta': [
    { f: 'colegios/03-entrega-de-regalos', t: 'Licenciatura · Instituto Santa Marta · noviembre de 2026' },
    { f: 'colegios/04-publico-chilenidad', t: 'Fiestas Patrias · Instituto Santa Marta · septiembre de 2026' },
    { f: 'colegios/santa-marta-01', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-09', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-10', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-11', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-12', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-13', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-14', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-15', t: 'Titulación · Instituto Santa Marta' },
    { f: 'colegios/santa-marta-05', t: 'Promoción de kínder 2025 · Instituto Santa Marta' }
  ],
  'santo-tomas-superior': [
    { f: 'colegios/santo-tomas-superior-02', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-06', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-07', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-08', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-09', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-10', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-11', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-12', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-13', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-14', t: 'Investidura · Santo Tomás, educación superior' },
    { f: 'colegios/santo-tomas-superior-15', t: 'Investidura · Santo Tomás, educación superior' }
  ],
  'ucm': [
    { f: 'colegios/ucm-01', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-02', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-03', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-04', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-05', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-06', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-07', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-08', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-09', t: 'Investidura · Universidad Católica del Maule' },
    { f: 'colegios/ucm-12', t: 'Titulación · Universidad Católica del Maule' },
    { f: 'colegios/ucm-13', t: 'Titulación · Universidad Católica del Maule' },
    { f: 'colegios/ucm-14', t: 'Titulación · Universidad Católica del Maule' },
    { f: 'colegios/ucm-15', t: 'Titulación · Universidad Católica del Maule' }
  ]
};
