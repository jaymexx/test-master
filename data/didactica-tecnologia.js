// Didáctica de la Tecnología: test real del profesor y preguntas sacadas de sus cinco presentaciones.
(() => {
  const list = [];
  // La primera opción es la correcta; aquí se reparte su posición para que no salga siempre la A.
  const push = (section, tag, q, options, exp) => {
    const n = list.length, answer = n % options.length;
    const opts = options.slice(1);
    opts.splice(answer, 0, options[0]);
    list.push({ id: 'dt' + (n + 1), section, tag, q, options: opts, answer, exp });
  };
  const inSection = (section) => (tag, ...a) => push(section, tag, ...a);

  // Herramientas: { clave: [nombre, para qué sirve] }. De aquí salen las preguntas y las tablas del resumen.
  const GIMP = {
    lapiz: ['Lápiz', 'Crear trazos a mano alzada de bordes muy definidos'],
    pincel: ['Pincel', 'Crear trazos a mano alzada de bordes suavizados'],
    aerografo: ['Aerógrafo', 'Pintar variando la intensidad del color con el flujo'],
    tinta: ['Tinta', 'Trazar líneas similares a las de una pluma'],
    goma: ['Goma', 'Borrar zonas de la imagen con el pincel elegido'],
    lupa: ['Lupa', 'Aumentar el zoom para ver los detalles'],
    cubeta: ['Relleno de cubeta', 'Rellenar zonas cerradas con un color o un patrón'],
    degradado: ['Mezcla o degradado', 'Rellenar pasando poco a poco de un color a otro'],
    emborronar: ['Emborronar', 'Tiznar los colores, como un difumino sobre lápices'],
    enfoque: ['Desenfocar o enfocar', 'Disminuir o aumentar la nitidez de una zona'],
    clonado: ['Herramienta de clonado', 'Pintar una zona tomando como muestra otra parte'],
    rotar: ['Rotar', 'Girar la imagen o la selección sobre un eje'],
    escalar: ['Escalar', 'Modificar el tamaño de la imagen o la selección'],
    inclinar: ['Inclinar', 'Ladear la imagen, por ejemplo en horizontal'],
    perspectiva: ['Perspectiva', 'Cambiar la perspectiva de una imagen o selección'],
    invertir: ['Invertir', 'Voltear la imagen para crear reflejos']
  };
  const GSEL = {
    libre: ['Selección libre', 'Seleccionar dibujando el contorno a mano con el ratón'],
    difusa: ['Selección difusa', 'Seleccionar píxeles contiguos de color parecido'],
    color: ['Selección por color', 'Seleccionar zonas del mismo color, aunque estén separadas'],
    tijeras: ['Tijeras inteligentes', 'Seleccionar formas adaptándose al color por el que pasa'],
    frente: ['Selección del frente', 'Seleccionar un elemento que está delante de otros'],
    rutas: ['Herramienta de rutas', 'Crear selecciones mediante curvas Bézier'],
    mascara: ['Máscara rápida', 'Cubrir la imagen de rojo y borrar lo que se quiere seleccionar'],
    eliptica: ['Selección elíptica', 'Seleccionar zonas con forma de elipse o de círculo']
  };
  const FIL = {
    difuminar: ['Difuminar', 'Suavizar bordes muy marcados o contrastes acusados'],
    realzar: ['Realzar', 'Mejorar imágenes con imperfecciones, como las de un escáner'],
    distorsion: ['Distorsiones', 'Transformar la imagen con efectos como lentes u ondas'],
    luces: ['Luces y sombras', 'Producir efectos de iluminación, como una supernova'],
    ruido: ['Ruido', 'Trabajar con píxeles aleatorios mezclados en la imagen'],
    bordes: ['Detectar bordes', 'Resaltar las áreas con mayor contraste de color']
  };
  const IWIN = {
    pizarra: ['Pizarra', 'Es toda la zona donde se dibuja'],
    pagina: ['Página', 'Define el área de salida para imprimir o exportar'],
    menus: ['Barra de menús', 'Contiene los menús desplegables más importantes'],
    comandos: ['Barra de comandos', 'Tiene iconos de muchas opciones de los menús'],
    ajuste: ['Barra de controles de ajuste', 'Activa y desactiva los puntos de ajuste'],
    controles: ['Controles de herramienta', 'Muestra las opciones de la herramienta seleccionada'],
    caja: ['Caja de herramientas', 'Contiene lo necesario para seleccionar, dibujar o modificar'],
    paleta: ['Paleta de colores', 'Permite arrastrar un color hasta un objeto'],
    estado: ['Barra de estado', 'Informa de la capa, la posición del cursor y el zoom']
  };
  const INK = {
    selector: ['Selector', 'Seleccionar objetos'],
    nodo: ['Nodo', 'Crear, eliminar y desplazar los nodos de un trazo'],
    retoques: ['Retoques', 'Hacer pequeños cambios en objetos, trazos y colores'],
    rectangulo: ['Rectángulo', 'Dibujar cuadrados y rectángulos, también redondeados'],
    caja3d: ['Caja 3D', 'Dibujar cajas en tres dimensiones que se pueden editar'],
    elipse: ['Elipse', 'Dibujar elipses, círculos y arcos'],
    estrella: ['Estrella', 'Dibujar estrellas y polígonos regulares'],
    espiral: ['Espiral', 'Dibujar espirales de Arquímedes'],
    lapiz: ['Lápiz', 'Dibujar trazos a mano alzada de forma sencilla'],
    pluma: ['Pluma', 'Dibujar trazos controlando con precisión las curvas Bézier'],
    caligrafia: ['Caligrafía', 'Dibujar pinceladas de anchura variable'],
    spray: ['Spray', 'Esparcir copias de un objeto como un aerosol'],
    goma: ['Goma de borrar', 'Eliminar objetos enteros o partes de ellos'],
    cubo: ['Cubo de pintura', 'Rellenar de color una zona del dibujo'],
    degradado: ['Degradado', 'Crear una transición suave entre dos o más colores'],
    cuentagotas: ['Cuentagotas', 'Coger un color que ya existe en el dibujo'],
    conectores: ['Conectores', 'Enlazar objetos con líneas, como en un organigrama']
  };
  const SKP = {
    linea: ['Línea', 'Crear aristas que, al cerrarse, forman caras'],
    empujar: ['Empujar/tirar', 'Extruir una superficie plana para darle volumen'],
    sigueme: ['Sígueme', 'Extruir una superficie a lo largo de una trayectoria'],
    medir: ['Medir', 'Tomar distancias, crear guías o cambiar la escala'],
    pintar: ['Pintar', 'Dar color o textura a las superficies del modelo'],
    offset: ['Equidistancia (offset)', 'Copiar líneas a una distancia uniforme de las originales']
  };
  const lower = s => s[0].toLowerCase() + s.slice(1);
  // Cada fila: 'correcta distractor distractor distractor'. Las falsas son funciones de otras herramientas del mismo programa.
  const tools = (section, tag, set, ask, rows) => rows.forEach(r => {
    const k = r.split(' ');
    push(section, tag, ask(set[k[0]][0]), k.map(x => set[x][1]),
      `«${set[k[0]][0]}»: ${lower(set[k[0]][1])}. Las otras opciones describen: ${k.slice(1).map(x => set[x][0]).join(', ')}.`);
  });

  // ------------------------------------------------ TEST REAL DEL PROFESOR
  const te = inSection('Test real del profesor');
  te('Test real', 'La herramienta «Sígueme» en SketchUp sirve para:',
    ['Crear formas 3D extruyendo superficies 2D a lo largo de una trayectoria predeterminada', 'Poder extruir cualquier superficie hasta convertirla en una forma tridimensional', 'Medir distancias', 'Crear copias de líneas a una distancia uniforme de las originales'],
    'La clave es «a lo largo de una trayectoria». Las otras opciones describen Empujar/tirar, Medir y Equidistancia (offset).');
  te('Test real', '¿Qué son los elementos transversales?',
    ['Son aquellos que pueden estar presentes en todas las áreas', 'Son las asignaturas troncales', 'Son los contenidos mínimos de una asignatura', 'Los estándares de aprendizaje'],
    'No son patrimonio de un área: están en todas. Ejemplos: educación vial, para la salud, para la paz, del consumidor, medioambiental e igualdad de género.');
  te('Test real', '¿Qué licencia utiliza GIMP?',
    ['GPL (General Public License)', 'Licencia comercial propietaria', 'Licencia de pago por suscripción', 'Licencia exclusivamente educativa'],
    'Con la licencia GPL se pueden hacer las copias que se necesiten, algo muy útil en la enseñanza.');
  te('Test real', '¿Qué función tiene la página en Inkscape?',
    ['Definir el área de salida para imprimir o exportar', 'Indicar la posición del cursor', 'Mostrar los colores', 'Contener todas las herramientas'],
    'Las otras opciones describen la barra de estado, la paleta de colores y la caja de herramientas.');
  te('Test real', '¿Cuál es la principal diferencia entre una imagen «mapa de bits» y una «vectorial»?',
    ['La imagen vectorial se puede ampliar sin que se deforme', 'La imagen «vectorial» se ve pixelada si hacemos zoom', 'La imagen «mapa de bits» se puede ampliar sin deformarse', 'La imagen «mapa de bits» está formada por formas geométricas'],
    'La vectorial se basa en fórmulas matemáticas y no pierde calidad al ampliarla. Las otras opciones cambian una por otra.');
  te('Test real', '¿Qué colores se combinan para obtener el color de un píxel?',
    ['Rojo, verde y azul', 'Rojo, amarillo y negro', 'Cian, magenta y amarillo', 'Verde, amarillo y azul'],
    'Es el modo RGB (red, green, blue), el de las pantallas. Cian, magenta y amarillo son los de la impresión.');
  te('Test real', 'Con la LOMCE, la Comunidad de Madrid cambió el nombre de la asignatura de Tecnología por el de:',
    ['Tecnología, Programación y Robótica', 'Tecnología y Digitalización', 'Digitalización', 'Tecnologías de la Información'],
    'TPR es de la LOMCE. «Tecnología y Digitalización» y «Digitalización» son nombres de la LOMLOE.');
  te('Test real', '¿Qué hace la herramienta «tampón de clonar» o «herramienta de clonado» en GIMP?',
    ['Clona una parte de la imagen para borrar zonas que no nos interesan', 'Sirve para realizar trazados similares a los de una pluma', 'Aumenta o disminuye el enfoque de una imagen', 'Sirve para difuminar imágenes'],
    'Se pulsa Ctrl y se hace clic en la zona de muestra. Las otras opciones describen Tinta, Desenfocar/Enfocar y Emborronar.');
  te('Test real', '¿Cuál fue la ley que introdujo la ESO y la Tecnología en el sistema educativo de España?',
    ['LOGSE', 'LOE', 'LOMCE', 'LOCE'],
    'La LOGSE (1990) creó la ESO, amplió la enseñanza obligatoria hasta los 16 años e incorporó la Tecnología.');
  te('Test real', '¿Cuál de estas NO es una competencia clave de la ley actual, LOMLOE?',
    ['Competencia matemática', 'Competencia en conciencia y expresiones culturales', 'Competencia ciudadana', 'Competencia digital'],
    'La matemática no va sola: el nombre completo es «Competencia matemática y competencia en ciencia, tecnología e ingeniería» (STEM). Las otras tres sí son competencias con nombre propio.');

  // ------------------------------------------------ LEYES Y CURSOS
  const le = inSection('Leyes y cursos');
  le('Leyes', '¿Qué ley estableció la EGB, el BUP y la enseñanza obligatoria hasta los 14 años?', ['LGE (1970)', 'LODE (1985)', 'LOGSE (1990)', 'LOE (2006)'], 'La Ley General de Educación o Ley Villar Palasí. La LOGSE subió después la edad obligatoria a los 16 años.');
  le('Leyes', '¿Qué ley incorporó el sistema de colegios concertados?', ['LODE (1985)', 'LOECE (1980)', 'LOPEG (1995)', 'LOMCE (2013)'], 'La LODE, Ley Orgánica reguladora del Derecho a la Educación, «introduce el concierto».');
  le('Leyes', '¿Qué dos leyes no llegaron a aplicarse?', ['LOECE y LOCE', 'LODE y LOGSE', 'LOPEG y LOE', 'LOMCE y LOMLOE'], 'La LOECE (1980) jamás entró en vigor y la LOCE (2002) se derogó sin aplicarse.');
  le('Leyes', '¿Qué ley amplió la escolaridad obligatoria hasta los 16 años?', ['LOGSE (1990)', 'LGE (1970)', 'LOE (2006)', 'LOMCE (2013)'], 'La LOGSE. También dio mucho peso a las comunidades autónomas en los contenidos.');
  le('Leyes', '¿Qué ley fue rechazada por los sindicatos de profesores por creer que abría la puerta a privatizar la enseñanza?', ['LOPEG (1995)', 'LGE (1970)', 'LODE (1985)', 'LOMLOE (2020)'], 'Los apuntes la llaman «la ley que nació con la oposición del profesorado». Trata de la participación, la evaluación y el gobierno de los centros.');
  le('Leyes', '¿Qué ley incluyó la asignatura de Educación para la Ciudadanía y los Derechos Humanos?', ['LOE (2006)', 'LOGSE (1990)', 'LOCE (2002)', 'LOMCE (2013)'], 'La LOE la hizo obligatoria y evaluable, y eso trajo polémica.');
  le('Leyes', '¿Qué ley es conocida como «Ley Wert»?', ['LOMCE (2013)', 'LOE (2006)', 'LOMLOE (2020)', 'LOCE (2002)'], 'Por el ministro José Ignacio Wert. Recuperó las reválidas y dio plena validez académica a la Religión.');
  le('Leyes', '¿Qué hizo la LOMCE con la asignatura de Religión?', ['Le devolvió la plena validez académica', 'La eliminó de los centros públicos', 'La hizo obligatoria para todo el alumnado', 'La sustituyó por Educación en Valores'], 'Los apuntes destacan eso y la recuperación de las pruebas externas o reválidas.');
  le('Leyes', 'Ordena estas leyes de la más antigua a la más reciente:', ['LGE, LODE, LOGSE, LOE', 'LODE, LGE, LOE, LOGSE', 'LOGSE, LGE, LODE, LOE', 'LGE, LOGSE, LODE, LOE'], '1970, 1985, 1990 y 2006.');
  le('Leyes', '¿Cuál de estas leyes es preconstitucional?', ['Ley Moyano (1857)', 'LODE (1985)', 'LOGSE (1990)', 'LOE (2006)'], 'La Ley Moyano y la LGE (1970) son anteriores a la Constitución de 1978. Las demás son posteriores.');
  le('Leyes', '¿Qué partido gobernaba cuando se aprobó la LOMCE?', ['PP', 'PSOE', 'UCD', 'PSOE y Unidas Podemos'], 'Las leyes del PP son la LOCE (2002) y la LOMCE (2013). Las dos llevan «Calidad» en el nombre.');
  le('Leyes', 'La LOMLOE es la Ley Orgánica 3/2020 que:', ['Modifica la LOE de 2006', 'Modifica la LOGSE de 1990', 'Desarrolla la LODE de 1985', 'Amplía la LOCE de 2002'], 'Su propio nombre lo dice: Ley Orgánica de Modificación de la LOE.');
  le('LOMLOE', '¿Qué regula el Real Decreto 217/2022?', ['La ordenación y enseñanzas mínimas de la ESO', 'La ordenación y enseñanzas mínimas de Bachillerato', 'La evaluación y la promoción en todas las etapas', 'La competencia digital de los profesores'], '217/2022, ESO; 243/2022, Bachillerato; 984/2021, evaluación, promoción y titulación.');
  le('LOMLOE', '¿Qué Real Decreto establece las enseñanzas mínimas del Bachillerato?', ['RD 243/2022', 'RD 217/2022', 'RD 984/2021', 'Decreto 65/2022'], 'El 217/2022 es el de la ESO, el 984/2021 el de evaluación y el Decreto 65/2022 es el de la ESO en Madrid.');
  le('LOMLOE', '¿Qué regula el Real Decreto 984/2021?', ['La evaluación, la promoción y la titulación', 'Las enseñanzas mínimas de la ESO', 'Las enseñanzas mínimas del Bachillerato', 'El currículo de la Comunidad de Madrid'], 'Abarca la evaluación y promoción en Primaria, y la evaluación, promoción y titulación en ESO, Bachillerato y FP.');
  le('LOMLOE', '¿Qué documento fija el currículo de la ESO en la Comunidad de Madrid?', ['Decreto 65/2022', 'Decreto 64/2022', 'Real Decreto 217/2022', 'Real Decreto 243/2022'], 'El 64/2022 es el del Bachillerato en Madrid. Los que llevan «Real» son estatales.');
  le('LOMLOE', '¿Cuál de estos cambios corresponde a la LOMLOE?', ['Desaparece la jerarquía entre materias', 'Se recuperan las reválidas de final de etapa', 'Se suprime la Diversificación Curricular', 'Se crea la asignatura de TPR'], 'Todas las materias pasan a ser igual de importantes. Las reválidas y TPR son de la LOMCE, y Diversificación aparece en 3.º y 4.º con la LOMLOE.');
  le('LOMLOE', 'Con la LOMLOE, la evaluación extraordinaria en la ESO:', ['Desaparece: solo hay una final', 'Se mantiene en septiembre', 'Se mantiene solo en 4.º de ESO', 'Se sustituye por una reválida'], 'Los apuntes: «Desaparece la evaluación extraordinaria en la ESO. Única evaluación final».');
  le('LOMLOE', 'Con la LOMLOE, el programa de Diversificación Curricular se ofrece en:', ['3.º y 4.º de ESO', '1.º y 2.º de ESO', '2.º y 3.º de ESO', '1.º y 2.º de Bachillerato'], 'Aparece en los dos últimos cursos de la ESO.');
  le('LOMLOE', '¿En qué cursos se hacen las pruebas diagnósticas con la LOMLOE?', ['4.º de Primaria y 2.º de ESO', '6.º de Primaria y 4.º de ESO', '3.º de Primaria y 1.º de ESO', '4.º de ESO y 2.º de Bachillerato'], 'Desaparecen las pruebas de final de etapa, pero se mantienen estas diagnósticas.');
  le('LOMLOE', '¿Qué modalidad de Bachillerato aparece con la LOMLOE para quien no tiene clara su rama?', ['Bachillerato General', 'Bachillerato de Artes', 'Bachillerato de Ciencias y Tecnología', 'Bachillerato de Humanidades'], 'Es la novedad que destacan los apuntes.');
  le('LOMLOE', '¿Cómo organiza la LOMLOE la ESO?', ['1.º a 3.º por un lado y 4.º por otro', '1.º y 2.º por un lado y 3.º y 4.º por otro', '1.º por un lado y 2.º a 4.º por otro', 'Los cuatro cursos forman un único bloque'], 'Los apuntes: «Organización: 1.º-3.º ESO y 4.º ESO».');
  le('LOMLOE', 'Los niveles de competencia digital de los profesores van:', ['De A1 a C2, como en los idiomas', 'Del 1 al 10, como las notas', 'De básico a avanzado, en dos niveles', 'De D1 a D5, según la etapa'], 'Son A1, A2, B1, B2, C1 y C2, igual que las acreditaciones de idiomas.');
  le('Historia', '¿Para qué se incorporó la Tecnología con la LOGSE?', ['Para suplir la falta de asignaturas técnicas', 'Para sustituir a las Matemáticas aplicadas', 'Para preparar las pruebas de la Universidad', 'Para enseñar solo ofimática e internet'], 'Era una idea para dar cultura y habilidades tecnológicas a todo el alumnado.');
  le('Historia', '¿Qué asignatura de la EGB fue el antecedente de la Tecnología?', ['Pretecnología', 'Robótica', 'Digitalización', 'Tecnología Industrial'], 'Se reconducían las horas de pretecnología de EGB y las EATP de 2.º de BUP.');
  le('Historia', 'En los comienzos de la asignatura, el perfil del profesorado de Tecnología era:', ['Muy variado: FP, maestros y titulados', 'Solo ingenieros superiores', 'Solo profesores de Matemáticas', 'Solo licenciados en Informática'], 'Esa mezcla de perfiles dio lugar a metodologías muy distintas, que nadie controlaba.');
  le('Historia', '¿Qué diferencia los proyectos de Tecnología de los trabajos manuales?', ['El método del proyecto', 'El precio de los materiales', 'El tamaño del aula-taller', 'El número de alumnos'], 'Los apuntes señalan el método del proyecto como diferencia con los trabajos manuales.');
  le('Historia', '¿Qué ley concretó los temas de Tecnología y añadió los de informática, con un giro más teórico?', ['LOCE', 'LOGSE', 'LOE', 'LODE'], 'Reaccionaba a que en muchos sitios el taller se había convertido en «trabajos manuales».');
  le('Historia', '¿Cuál fue un problema de la asignatura con la LOMCE en Madrid?', ['Más temario con solo 2 horas semanales', 'Desapareció de toda la ESO', 'Dejó de tener contenidos de programación', 'Pasó a darse solo en Bachillerato'], 'Pasó de 3 horas en 1.º y 3.º a 2 horas en 1.º, 2.º y 3.º, con más temario.');
  le('Historia', '¿Qué espacios son propios de la asignatura de Tecnología?', ['Aula-taller, aula de Informática y aula', 'Laboratorio de Química y gimnasio', 'Biblioteca, salón de actos y patio', 'Solo el aula de Informática'], 'Son las tres clases de espacios que citan los apuntes.');
  le('Cursos', 'Según el RD 217/2022, «Tecnología y Digitalización» se cursa:', ['Al menos en un curso de 1.º a 3.º de ESO', 'Solo en 4.º de ESO, como optativa', 'En todos los cursos de la ESO', 'Solo en 1.º de Bachillerato'], 'En 4.º las optativas son «Tecnología» y «Digitalización».');
  le('Cursos', 'En Madrid, con la LOMLOE, ¿en qué cursos se da «Tecnología y Digitalización»?', ['2.º y 3.º de ESO', '1.º y 2.º de ESO', '3.º y 4.º de ESO', '1.º y 4.º de ESO'], '3 horas en 2.º y 2 horas en 3.º. En 1.º se ofrece «Ciencias de la Computación».');
  le('Cursos', 'En Madrid, ¿qué optativa se ofrece en 1.º y 2.º de ESO?', ['Ciencias de la Computación', 'Digitalización', 'Tecnología Industrial', 'Tecnología e Ingeniería'], 'Son 2 horas y no todos los centros la dan.');
  le('Cursos', '¿Qué materias de Tecnología se ofrecen en 4.º de ESO con la LOMLOE?', ['Tecnología y también Digitalización', 'Tecnología, Programación y Robótica', 'Tecnología e Ingeniería I', 'Ciencias de la Computación'], 'En Madrid son 3 horas cada una. TPR es de la LOMCE, e Ingeniería, de Bachillerato.');
  le('Cursos', '¿Cómo se llama la materia de Tecnología en Bachillerato con la LOMLOE?', ['Tecnología e Ingeniería', 'Tecnología Industrial', 'Tecnología y Digitalización', 'Tecnología, Programación y Robótica'], '«Tecnología Industrial» era el nombre con la LOMCE. Ahora son Tecnología e Ingeniería I y II, con 4 horas en Madrid.');
  le('Contenidos', '¿En qué curso y materia se empieza con los circuitos neumáticos?', ['Tecnología de 4.º de ESO', 'Tecnología y Digitalización de 2.º', 'Tecnología y Digitalización de 3.º', 'Ciencias de la Computación de 1.º'], 'La neumática básica, la electrónica digital y las puertas lógicas están en 4.º de ESO.');
  le('Contenidos', '¿En qué materia se introducen el diseño y la impresión 3D?', ['Tecnología y Digitalización de 3.º', 'Ciencias de la Computación de 1.º', 'Tecnología y Digitalización de 2.º', 'Ciencias de la Computación de 2.º'], 'En 3.º está la «Introducción a la fabricación digital. Diseño e impresión 3D».');
  le('Contenidos', 'La programación por bloques de «Ciencias de la Computación» de 1.º sirve para hacer:', ['Animaciones y videojuegos', 'Sistemas de supervisión SCADA', 'Circuitos con puertas lógicas', 'Cálculos de estructuras'], 'También presentaciones y aplicaciones para móviles. En 2.º se pasa a los lenguajes textuales.');
  le('Contenidos', '¿Cuál de estos bloques NO es de «Tecnología y Digitalización»?', ['Máquinas térmicas', 'Proceso de resolución de problemas', 'Comunicación y difusión de ideas', 'Tecnología sostenible'], 'Las máquinas térmicas son de Tecnología e Ingeniería II (2.º de Bachillerato).');

  // ------------------------------------------------ PROGRAMACIÓN Y TFM
  const pr = inSection('Programación y TFM');
  pr('Programación', '¿Qué es la programación didáctica?', ['El instrumento de planificación de cada área', 'El libro de texto elegido por el departamento', 'El horario semanal de cada grupo y profesor', 'El informe final con las notas del alumnado'], 'Sirve para planificar, desarrollar y evaluar el área. En ella se concretan los elementos del currículo para cada curso.');
  pr('Programación', '¿Quién elabora la programación didáctica de cada área?', ['El equipo docente', 'El Consejo Escolar', 'La inspección educativa', 'El Ministerio de Educación'], 'La elabora el equipo docente. La comisión de coordinación pedagógica fija los criterios para elaborarla y evaluarla.');
  pr('Programación', '¿Quién establece los criterios para elaborar y evaluar las programaciones?', ['La comisión de coordinación pedagógica', 'La asociación de madres y padres', 'El tutor o tutora de cada grupo', 'La secretaría del centro'], 'Lo hace cada año, al inicio del curso.');
  pr('Programación', '¿Dónde se describen la localidad, el centro y el alumnado?', ['En la contextualización', 'En la justificación', 'En el marco teórico', 'En los anexos'], 'La justificación explica por qué se programa así, y el marco teórico da base a los aspectos innovadores.');
  pr('Programación', '¿Qué recoge la justificación de una programación?', ['El papel de la asignatura y la normativa básica', 'Las características del barrio y las familias', 'El calendario de exámenes y recuperaciones', 'Los porcentajes de la nota final'], 'También las decisiones pedagógicas tomadas. El barrio y las familias van en la contextualización.');
  pr('Programación', '¿Qué se explica en el marco teórico?', ['La relevancia de los aspectos innovadores', 'El tamaño y la economía de la localidad', 'Los objetivos de etapa, copiados tal cual', 'Las recuperaciones de cada evaluación'], 'Se justifica su uso y se citan fuentes adecuadas y actuales.');
  pr('Currículo', '¿Cómo se llaman ahora los contenidos en la LOMLOE?', ['Saberes básicos', 'Descriptores operativos', 'Criterios de evaluación', 'Objetivos de etapa'], 'Los apuntes lo escriben así: «Saberes básicos (contenidos)».');
  pr('Currículo', '¿De dónde se sacan los saberes básicos para programar en Madrid?', ['Del Decreto autonómico', 'Del libro de texto', 'De la PGA del centro', 'De la Ley Orgánica'], 'Del Decreto 65/2022 en la ESO. Se copian tal cual.');
  pr('Currículo', 'Las competencias específicas vienen relacionadas en el Decreto con:', ['Los descriptores operativos', 'Las actividades extraescolares', 'Los recursos didácticos', 'Los criterios de calificación'], 'También los criterios de evaluación se relacionan con las competencias específicas.');
  pr('Currículo', '¿Cuántas competencias clave hay en la LOMCE y en la LOMLOE?', ['7 en la LOMCE y 8 en la LOMLOE', '8 en la LOMCE y 7 en la LOMLOE', '7 en las dos leyes', '8 en las dos leyes'], 'La LOMLOE añade la plurilingüe y reorganiza las demás.');
  pr('Currículo', '¿Qué competencia clave es nueva en la LOMLOE?', ['Plurilingüe', 'Digital', 'Comunicación lingüística', 'Conciencia y expresiones culturales'], 'Las otras tres ya aparecían en la lista de la LOMCE.');
  pr('Currículo', '¿Cuál de estas es una competencia clave de la LOMLOE?', ['Competencia emprendedora', 'Competencia tecnológica', 'Competencia artística', 'Competencia investigadora'], 'Las ocho: lingüística, plurilingüe, STEM, digital, personal-social y de aprender a aprender, ciudadana, emprendedora y cultural.');
  pr('Evaluación', 'Una evaluación que detecta las dificultades en el momento en que se producen es:', ['Continua', 'Integradora', 'Diversa', 'Extraordinaria'], 'Permite adaptar a tiempo las actividades de enseñanza y aprendizaje.');
  pr('Evaluación', 'Una evaluación que tiene en cuenta el resto de las asignaturas es:', ['Integradora', 'Continua', 'Formativa', 'Inicial'], 'Busca la consecución conjunta de los objetivos y competencias.');
  pr('Evaluación', 'Una evaluación que sirve para mejorar el proceso de aprendizaje es:', ['Formativa', 'Diversa', 'Integradora', 'Externa'], 'Se adoptan estrategias y se adecuan las actividades para mejorar.');
  pr('Evaluación', '«10 % actitud, 25 % Informática, 25 % taller y 40 % exámenes» son:', ['Criterios de calificación', 'Criterios de evaluación', 'Instrumentos de evaluación', 'Competencias específicas'], 'La pista son los porcentajes para la nota. Los criterios de evaluación vienen en el Decreto.');
  pr('Evaluación', '¿Para qué sirve evaluar la práctica docente?', ['Para comprobar si la programación es efectiva', 'Para poner la nota final a los alumnos', 'Para elegir al director del centro', 'Para decidir los contenidos mínimos'], 'La programación es un documento vivo. Se usan indicadores de logro y puede ayudar una rúbrica.');
  pr('Diversidad', '¿Cuál de estas es una medida de apoyo ordinaria?', ['Los desdobles', 'La adaptación curricular significativa', 'La titulación anticipada', 'La prueba de acceso a la Universidad'], 'Los apuntes citan también las actividades de refuerzo y ampliación, la optatividad y los planes de refuerzo.');
  pr('Transversales', '¿Cuál de estos es un elemento transversal?', ['La educación vial', 'La electrónica digital', 'El dibujo en perspectiva', 'La programación por bloques'], 'Está presente en todas las áreas. Las otras opciones son contenidos propios de una materia.');
  pr('TFM', '¿Cuántas palabras debe tener el resumen o abstract del TFM?', ['Entre 250 y 300', 'Entre 50 y 100', 'Entre 500 y 600', 'Entre 1000 y 1200'], 'En un único párrafo. Se traduce al inglés y se acompaña de 5 palabras clave por orden alfabético.');
  pr('TFM', '¿Cuál es la extensión del TFM, sin contar anexos?', ['Entre 6000 y 20 000 palabras', 'Entre 2000 y 5000 palabras', 'Entre 20 000 y 40 000 palabras', 'No hay límite de palabras'], 'Las programaciones suelen ser más extensas que las investigaciones.');
  pr('TFM', '¿Qué formato se usa para las citas del TFM?', ['APA', 'Harvard', 'Chicago', 'Vancouver'], 'APA, 7.ª edición.');
  pr('TFM', '¿Cuánto dura como máximo la exposición en la defensa del TFM?', ['4 minutos', '10 minutos', '15 minutos', '30 minutos'], 'Después hay 15 minutos de debate con el tribunal.');

  // ------------------------------------------------ GIMP
  const gi = inSection('GIMP');
  const sirve = (prog) => (n) => `En ${prog}, ¿para qué sirve la herramienta «${n}»?`;
  tools('GIMP', 'Herramientas', GIMP, sirve('GIMP'), [
    'lapiz pincel tinta cubeta', 'pincel lapiz aerografo emborronar', 'aerografo tinta lapiz degradado', 'tinta aerografo clonado pincel',
    'cubeta degradado clonado goma', 'degradado cubeta emborronar enfoque', 'emborronar enfoque clonado tinta', 'enfoque emborronar lupa clonado',
    'lupa escalar enfoque perspectiva', 'rotar inclinar invertir escalar', 'escalar lupa rotar perspectiva', 'inclinar rotar perspectiva invertir',
    'perspectiva inclinar escalar rotar', 'invertir rotar clonado inclinar']);
  tools('GIMP', 'Selección', GSEL, sirve('GIMP'), [
    'libre rutas eliptica difusa', 'difusa color tijeras frente', 'color difusa mascara libre', 'tijeras rutas color libre',
    'frente mascara difusa eliptica', 'rutas tijeras libre frente', 'mascara color frente rutas']);
  tools('GIMP', 'Filtros', FIL, n => `En GIMP, ¿para qué sirven los filtros de «${n}»?`, [
    'difuminar realzar bordes luces', 'realzar difuminar distorsion ruido', 'distorsion luces difuminar bordes', 'luces distorsion realzar bordes', 'bordes ruido luces difuminar']);
  gi('Imagen', '¿Qué es un píxel?', ['La menor unidad homogénea en color de una imagen digital', 'La cantidad de puntos por pulgada de una impresión', 'El número de colores que puede tener una imagen', 'El contorno cerrado de una zona seleccionada'], 'Viene de «picture element», elemento de imagen.');
  gi('Imagen', '¿Qué determina la profundidad de color?', ['El número de colores que puede tener cada píxel', 'La cantidad de píxeles a lo ancho de la imagen', 'El tamaño del papel en el que se imprime', 'El orden en que se apilan las capas'], 'Se mide en bits por píxel e influye en la calidad del color.');
  gi('Imagen', 'Una imagen tiene una resolución de 800 x 600. ¿Qué indica el primer número?', ['Los píxeles a lo ancho', 'Los píxeles a lo alto', 'Los puntos por pulgada', 'Los colores disponibles'], 'Primero las columnas (ancho) y después las filas (alto).');
  gi('Imagen', '¿A partir de qué valor se considera buena la resolución de impresión?', ['200 ppp', '50 ppp', '72 ppp', '100 ppp'], 'Ppp son puntos por pulgada.');
  gi('Imagen', '¿Qué ocurre al ampliar mucho una imagen de mapa de bits?', ['Se nota la pérdida de calidad: se pixela', 'Mantiene la calidad porque usa fórmulas', 'Se convierte en una imagen vectorial', 'Pierde los colores y queda en grises'], 'Está formada por puntos. Si aparece granulada, se dice que está pixelada.');
  gi('Imagen', '¿Cuántos colores puede tener una imagen RGB?', ['Más de 16 millones', 'Exactamente 256', 'Unos 1000', 'Solo 3'], '256 x 256 x 256 = 16 777 216. Los 256 niveles son los de cada color y los de la escala de grises.');
  gi('Programa', '¿Qué es GIMP?', ['Un programa para manipular imágenes', 'Un editor de gráficos vectoriales', 'Un programa de modelado en 3D', 'Un lenguaje de programación por bloques'], 'GNU Image Manipulation Program. Los otros describen Inkscape, SketchUp y Scratch.');
  gi('Programa', '¿En qué sistemas operativos funciona GIMP?', ['En GNU/Linux, Mac y Windows', 'Solo en GNU/Linux', 'Solo en Windows y Mac', 'Solo en tabletas y móviles'], 'Además tiene una versión portable que se lleva en una memoria USB, sin instalar.');
  gi('Programa', '¿Cuál es el formato propio de GIMP, que conserva todo el trabajo?', ['XCF', 'SVG', 'SKP', 'JPG'], 'SVG es de Inkscape y SKP de SketchUp. Para JPG hay que exportar.');
  gi('Programa', '¿Qué opción se usa en GIMP para obtener un archivo JPG o PNG?', ['Archivo > Exportar', 'Archivo > Guardar', 'Editar > Limpiar', 'Seleccionar > Nada'], 'Guardar crea el archivo XCF. Al exportar basta con escribir la extensión que se quiere.');
  gi('Programa', '¿Qué es el «color de frente» en GIMP?', ['El color con el que se pinta', 'El color del «papel» sobre el que se pinta', 'El color de la máscara rápida', 'El color más repetido en la imagen'], 'Por defecto es el negro. El «papel» es el color de fondo.');
  gi('Programa', '¿Qué hace la doble flecha junto a los colores en la caja de herramientas?', ['Intercambia el color de frente y el de fondo', 'Deshace el último trazo del dibujo', 'Invierte la imagen para crear un reflejo', 'Vuelve a los colores negro y blanco'], 'Para volver a negro sobre blanco se pulsan los cuadraditos de la parte inferior izquierda.');
  gi('Programa', '¿Dónde marcan las reglas de GIMP el punto (0,0)?', ['Arriba a la izquierda', 'Abajo a la izquierda', 'En el centro', 'Arriba a la derecha'], 'Y la medida viene en píxeles por defecto.');
  gi('Programa', 'En la barra de estado de GIMP se puede ver:', ['Las coordenadas del cursor y el zoom', 'El nombre del archivo y el modo de color', 'La lista de capas de la imagen', 'Los tipos de degradado disponibles'], 'El nombre del archivo y el modo de color aparecen en la barra de título.');
  gi('Herramientas', 'En una foto de playa quieres quitar una papelera tapándola con arena. ¿Qué herramienta de GIMP usas?', ['Herramienta de clonado', 'Relleno de cubeta', 'Emborronar', 'Invertir'], 'Se toma la arena como muestra (Ctrl + clic) y se pinta encima de la papelera.');
  gi('Herramientas', '¿Qué tecla se pulsa para elegir la zona de muestra con la herramienta de clonado?', ['Ctrl', 'Mayús', 'Alt', 'T'], 'Ctrl + clic en la zona de muestra. La T activa la herramienta de texto.');
  gi('Herramientas', '¿Qué diferencia hay entre el lápiz y el pincel en GIMP?', ['El lápiz tiene bordes definidos; el pincel, suaves', 'El lápiz tiene bordes suaves; el pincel, definidos', 'El lápiz solo pinta en gris; el pincel, en color', 'El lápiz dibuja rectas; el pincel, solo curvas'], 'Por lo demás funcionan igual.');
  gi('Herramientas', '¿Qué hace el alisado en la herramienta de texto?', ['Evita los bordes duros en las letras', 'Separa las líneas del texto', 'Cambia el tipo de letra', 'Alinea el texto a la derecha'], 'Las otras opciones son el espaciado de línea, la tipografía y la justificación.');
  gi('Selección', 'Quieres seleccionar todas las zonas rojas de una imagen, aunque no se toquen. ¿Qué usas en GIMP?', ['Selección por color', 'Selección difusa', 'Selección elíptica', 'Tijeras inteligentes'], 'La selección difusa solo coge los píxeles contiguos.');
  gi('Selección', '¿Qué tecla hace que la selección rectangular sea cuadrada en GIMP?', ['Mayús', 'Ctrl', 'Alt', 'Tabulador'], 'Se pulsa después de hacer clic. Con Ctrl, el punto inicial pasa a ser el centro.');
  gi('Selección', 'Con la máscara rápida de GIMP, la imagen se cubre de un tono:', ['Rojizo', 'Azulado', 'Verdoso', 'Grisáceo'], 'No se ha pintado nada: es una máscara. Lo que se borra de ella queda seleccionado.');
  gi('Capas', '¿Con qué comparan los apuntes las capas de GIMP?', ['Con acetatos puestos unos encima de otros', 'Con las páginas de un cuaderno de dibujo', 'Con piezas de un puzle que encajan', 'Con filtros de una cámara de fotos'], 'La parte vacía de una capa deja ver la que está debajo.');
  gi('Capas', '¿Qué ventaja tiene trabajar con capas?', ['Lo que se hace en una no afecta a las demás', 'La imagen se puede ampliar sin perder calidad', 'Los filtros se aplican a todas a la vez', 'El archivo se guarda siempre como JPG'], 'Los filtros, precisamente, no pueden aplicarse a más de una capa a la vez.');
  gi('Capas', '¿Qué indica el icono del ojo en la ventana de capas?', ['Que la capa es visible', 'Que la capa está bloqueada', 'Que la capa está enlazada con otra', 'Que la capa es la seleccionada'], 'Al pulsarlo, el ojo desaparece y la capa se oculta.');
  gi('Capas', '¿Para qué sirve el control de opacidad de una capa?', ['Para establecer su transparencia', 'Para cambiar su posición en la pila', 'Para transformarla junto a otras', 'Para cambiarle el nombre'], 'Se mueve el deslizante o se escribe el porcentaje.');
  gi('Filtros', '¿Qué restricción tienen los filtros de GIMP?', ['No se aplican a más de una capa a la vez', 'No se aplican a imágenes en modo RGB', 'No se aplican a fotografías escaneadas', 'No se pueden usar en Windows'], 'Tampoco sirven sobre zonas transparentes, y muchos solo funcionan en RGB.');
  gi('Prácticas', 'Para hacer un GIF animado en GIMP, cada imagen de la animación va en:', ['Una capa distinta', 'Un archivo distinto', 'Una ruta distinta', 'Una máscara distinta'], 'Después se exporta como .gif y se marca «Guardar como animación».');

  // ------------------------------------------------ INKSCAPE
  const ik = inSection('Inkscape');
  tools('Inkscape', 'Ventana', IWIN, n => `En la ventana de Inkscape, ¿qué función tiene «${n}»?`, [
    'pizarra pagina estado paleta', 'comandos ajuste estado caja', 'ajuste controles pagina comandos', 'controles caja ajuste estado',
    'caja paleta controles menus', 'paleta caja pagina estado', 'estado controles comandos pizarra']);
  tools('Inkscape', 'Herramientas', INK, sirve('Inkscape'), [
    'nodo selector conectores retoques', 'retoques nodo spray cuentagotas', 'caja3d rectangulo estrella espiral', 'elipse espiral estrella rectangulo', 'estrella elipse espiral caja3d',
    'espiral caligrafia elipse conectores', 'lapiz pluma caligrafia nodo', 'pluma lapiz caligrafia conectores', 'caligrafia pluma lapiz spray', 'spray cubo retoques goma',
    'cubo cuentagotas degradado spray', 'degradado cubo cuentagotas caligrafia', 'cuentagotas cubo degradado selector', 'conectores nodo pluma selector']);
  ik('Imagen vectorial', '¿Cómo se representan las imágenes vectoriales?', ['Con fórmulas matemáticas', 'Con una cuadrícula de píxeles', 'Con capas de fotografías', 'Con aristas y caras en 3D'], 'Un círculo, por ejemplo, se define con un centro y un radio.');
  ik('Imagen vectorial', '¿Cómo se define un círculo en una imagen vectorial?', ['Con un centro y un radio', 'Con dos puntos', 'Con varios puntos y una ecuación', 'Con una tabla de píxeles'], 'Con dos puntos se define un rectángulo, y con varios puntos y una ecuación, una curva.');
  ik('Imagen vectorial', '¿Qué inconveniente tienen las imágenes vectoriales?', ['Solo representan formas simples', 'Pierden calidad al ampliarlas', 'No se pueden mover ni estirar', 'No admiten ningún color'], 'Superponer formas simples da buenos resultados, pero no todas las imágenes se pueden describir con vectores.');
  ik('Imagen vectorial', 'Vas a diseñar un logotipo que se usará en una tarjeta y en una valla enorme. ¿Qué conviene?', ['Una imagen vectorial, con Inkscape', 'Una imagen de mapa de bits, con GIMP', 'Un modelo 3D, con SketchUp', 'Una foto exportada como GIF'], 'La vectorial se amplía sin perder calidad.');
  ik('Programa', '¿Qué es Inkscape?', ['Un editor de gráficos vectoriales gratuito', 'Un editor de fotografías de pago', 'Un programa de modelado en 3D', 'Un navegador de código libre'], 'Es de código libre. Sirve para diagramas, logotipos e ilustraciones.');
  ik('Programa', '¿Cuál es el formato principal de Inkscape?', ['SVG', 'XCF', 'SKP', 'PNG'], 'Scalable Vector Graphics. XCF es de GIMP y SKP de SketchUp.');
  ik('Atajos', '¿Qué tecla cambia a la herramienta Selector y permite volver a la anterior en Inkscape?', ['La barra espaciadora', 'La tecla Intro', 'La tecla Escape', 'El tabulador'], 'Intercambia el Selector con la herramienta que estaba activa.');
  ik('Atajos', '¿Qué tecla se mantiene pulsada para dibujar un círculo con la herramienta Elipse?', ['Ctrl', 'Mayús', 'Alt', 'Espacio'], 'Sin Ctrl sale una elipse. Es el primer paso de la práctica del fantasma.');
  ik('Atajos', 'Al arrastrar un color de la paleta con Mayús pulsada, cambia:', ['El borde del objeto', 'El relleno del objeto', 'El fondo de la página', 'La opacidad del objeto'], 'Sin Mayús cambia el relleno.');
  ik('Herramientas', 'En Inkscape, ¿qué pasa con los conectores si mueves los objetos que unen?', ['Los mantienen enlazados', 'Se borran del dibujo', 'Se quedan donde estaban', 'Se convierten en texto'], 'Por eso son útiles en organigramas y diagramas de flujo.');
  ik('Herramientas', '¿Qué diferencia hay entre el texto normal y el fluido en Inkscape?', ['En el fluido, los saltos de línea son automáticos', 'En el normal, los saltos de línea son automáticos', 'El fluido no se puede editar una vez escrito', 'El normal solo admite letras mayúsculas'], 'El fluido se escribe dentro de una caja creada antes. En el normal, los saltos se ponen a mano.');
  ik('Herramientas', 'La goma de borrar de Inkscape en modo «Tocar»:', ['Elimina objetos enteros', 'Elimina partes de objetos', 'Elimina solo el color', 'Elimina la capa completa'], 'Para borrar solo una parte se usa el modo «Cortar».');
  ik('Herramientas', '¿Cómo se redondean las esquinas de un rectángulo en Inkscape?', ['Arrastrando el tirador de la esquina superior derecha', 'Aplicando un degradado radial en las esquinas', 'Pulsando Ctrl mientras se dibuja el rectángulo', 'Usando la goma de borrar en modo «Cortar»'], 'Al arrastrarlo hacia abajo se redondean las cuatro esquinas a la vez.');
  ik('Herramientas', '¿Cómo pueden ser los degradados en Inkscape?', ['Lineales o radiales', 'Normales o fluidos', 'Continuos o parciales', 'Simples o dobles'], 'Sus colores se definen con las llamadas «paradas».');
  ik('Prácticas', 'En la práctica del fantasma, antes de editar los nodos hay que:', ['Convertir el objeto a trayecto', 'Exportar el dibujo como PNG', 'Agrupar los dos ojos', 'Aplicar un desenfoque'], 'Menú Trayecto > Objeto a trayecto. Después se añaden nodos con doble clic.');
  ik('Prácticas', '¿Con qué se consigue el efecto de tres dimensiones en el fantasma?', ['Con un degradado radial', 'Con la herramienta Caja 3D', 'Con la herramienta Espiral', 'Con los conectores'], 'Se aplica sobre un duplicado negro, transparente en el centro.');

  // ------------------------------------------------ SKETCHUP
  const sk = inSection('SketchUp');
  tools('SketchUp', 'Herramientas', SKP, sirve('SketchUp'), [
    'linea medir offset pintar', 'empujar sigueme linea offset', 'medir offset pintar linea', 'pintar linea empujar sigueme', 'offset medir sigueme empujar']);
  sk('Programa', '¿Para qué sirve SketchUp?', ['Para crear y modificar modelos en 3D', 'Para retocar fotografías digitales', 'Para dibujar gráficos vectoriales', 'Para programar robots por bloques'], 'Las otras opciones describen GIMP, Inkscape y un entorno de programación.');
  sk('Programa', '¿Qué formato de archivo usa SketchUp?', ['SKP', 'SVG', 'XCF', 'GIF'], 'SVG es de Inkscape y XCF de GIMP.');
  sk('Programa', '¿Qué empresa compró SketchUp a Google en 2012?', ['Trimble', 'Last Software', 'Adobe', 'Autodesk'], 'Last Software lo creó, Google lo compró en 2006 y Trimble, en 2012.');
  sk('Programa', '¿Por qué dos elementos están formados todos los diseños de SketchUp?', ['Aristas y caras', 'Píxeles y capas', 'Nodos y trayectos', 'Puntos y colores'], 'Las aristas son líneas rectas y las caras son las superficies que se crean. Los nodos son de Inkscape y los píxeles, de GIMP.');
  sk('Ventana', '¿Qué representa el eje azul en SketchUp?', ['La altura', 'El ancho', 'La profundidad', 'La escala'], 'Azul, altura; rojo, ancho; verde, profundidad.');
  sk('Ventana', '¿De qué color es el eje de la profundidad en SketchUp?', ['Verde', 'Azul', 'Rojo', 'Amarillo'], 'Azul, altura; rojo, ancho; verde, profundidad.');
  sk('Ventana', '¿Para qué sirve el cuadro de control de valores (CCV)?', ['Para ver e introducir las dimensiones', 'Para elegir los materiales y texturas', 'Para mover los ejes de coordenadas', 'Para guardar el modelo en la nube'], 'Informa de las medidas mientras se dibuja y permite escribirlas.');
  sk('Ventana', '¿Para qué está la figura humana en la pantalla de SketchUp?', ['Para hacerse una idea de las dimensiones', 'Para indicar dónde está el punto de origen', 'Para mostrar la ayuda del programa', 'Para animar el modelo terminado'], 'Sirve de referencia de tamaño.');
  sk('Ventana', 'Al dibujar una línea paralela a un eje en SketchUp:', ['La línea toma el color de ese eje', 'La línea se borra automáticamente', 'Aparece una cara de forma automática', 'El programa cambia de escala'], 'Ayuda a comprobar que se dibuja en la dirección correcta.');
  sk('Usos', 'Quieres convertir un rectángulo en una caja. ¿Qué herramienta de SketchUp usas?', ['Empujar/tirar', 'Sígueme', 'Equidistancia', 'Pintar'], 'La extrusión es recta, sin trayectoria.');
  sk('Usos', 'Quieres hacer una tubería curvada a partir de un círculo. ¿Qué herramienta de SketchUp usas?', ['Sígueme', 'Empujar/tirar', 'Medir', 'Equidistancia'], 'El círculo recorre una línea en forma de L. Es el ejemplo de los apuntes.');
  sk('Usos', 'Quieres dibujar el marco de una ventana a partir de su contorno. ¿Qué herramienta de SketchUp usas?', ['Equidistancia (offset)', 'Sígueme', 'Medir', 'Pintar'], 'Copia las líneas del contorno a una distancia uniforme.');
  sk('Usos', 'Necesitas líneas guía para colocar el alero de un tejado. ¿Qué herramienta de SketchUp las crea?', ['Medir', 'Sígueme', 'Pintar', 'Empujar/tirar'], 'Además de tomar distancias, crea guías y cambia la escala del modelo.');
  sk('Prácticas', 'En la práctica de la copa, ¿qué herramienta crea la superficie de revolución?', ['Sígueme', 'Empujar/tirar', 'Equidistancia', 'Rectángulo rotado'], 'Se selecciona el círculo como trayectoria y se hace clic sobre el perfil. El rectángulo rotado solo sirve para dibujar ese perfil.');
  sk('Prácticas', 'En la práctica de la casa, ¿cómo se levanta el tejado?', ['Moviendo la línea central en el eje azul', 'Moviendo la línea central en el eje rojo', 'Usando Sígueme alrededor de la planta', 'Pintando la cara superior de la casa'], 'Se divide la cara superior con una línea y se sube con la herramienta Mover.');

  // ------------------------------------------------ RESÚMENES
  const table = (head, rows) => `<div class="table-wrap fit"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i ? c : `<strong>${c}</strong>`}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const toolTable = set => table(['Herramienta', 'Para qué sirve'], Object.values(set));
  const ul = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

  const summaries = [
    { title: '⭐ Cómo pregunta el profesor', html:
      '<p class="note">Sacado de las 10 preguntas de su test obligatorio.</p>' + ul([
        '<strong>Cuatro opciones y una correcta.</strong> En las de herramientas, las falsas suelen ser funciones reales de <strong>otras herramientas del mismo programa</strong>.',
        '<strong>Descarta así:</strong> ponle nombre a cada opción («esto es Medir», «esto es Tinta»). La que queda es la correcta.',
        'De las 10, <strong>6 eran de programas e imagen</strong> (GIMP, Inkscape, SketchUp, píxeles y vectores) y 4, de leyes y currículo.',
        'Cuidado con los nombres a medias: «Competencia matemática» no es el nombre completo de la competencia clave.']) },
    { title: '⭐ Los tres programas de un vistazo', html:
      table(['', 'GIMP', 'Inkscape', 'SketchUp'], [
        ['Para', 'Retocar fotos', 'Logotipos e ilustraciones', 'Modelos en 3D'],
        ['Trabaja con', 'Mapa de bits (píxeles)', 'Vectores (fórmulas)', 'Aristas y caras'],
        ['Formato', 'XCF', 'SVG', 'SKP'],
        ['Origen', 'Libre, licencia GPL', 'Gratuito, código libre', 'Last Software, Google (2006), Trimble (2012)']]) +
      '<h3>Mapa de bits y vectorial</h3>' + ul([
        '<strong>Mapa de bits:</strong> píxeles de rojo, verde y azul. Al ampliar pierde calidad. Se imprime bien desde 200 ppp.',
        '<strong>Vectorial:</strong> formas geométricas. Se amplía sin perder calidad, pero solo representa formas simples.']) },
    { title: '⭐ GIMP: herramientas, selección y filtros', html:
      '<h3>Pintar, retocar y transformar</h3>' + toolTable(GIMP) + '<h3>Seleccionar</h3>' + toolTable(GSEL) + '<h3>Filtros</h3>' + toolTable(FIL) +
      '<h3>Capas</h3><p>Son como acetatos apilados. Lo que se hace en una no afecta a las demás. El ojo indica si se ve.</p>' },
    { title: '⭐ Inkscape: ventana y herramientas', html:
      '<h3>Partes de la ventana</h3>' + table(['Parte', 'Función'], Object.values(IWIN)) + '<h3>Herramientas</h3>' + toolTable(INK) +
      '<h3>Teclas</h3>' + ul(['<strong>Ctrl</strong> con la Elipse: círculo.', '<strong>Barra espaciadora:</strong> cambia al Selector y vuelve.', '<strong>Mayús</strong> al arrastrar un color: cambia el borde y no el relleno.']) },
    { title: '⭐ SketchUp: herramientas y ejes', html:
      toolTable(SKP) + '<h3>Ejes</h3>' + ul(['<strong>Azul:</strong> altura.', '<strong>Rojo:</strong> ancho.', '<strong>Verde:</strong> profundidad.']) +
      '<p><strong>No confundas:</strong> Empujar/tirar va recto. Sígueme recorre un camino.</p><p><strong>CCV:</strong> casilla donde se ven y se escriben las medidas.</p>' },
    { title: 'Leyes educativas y la asignatura de Tecnología', html:
      table(['Ley', 'Qué trajo', 'Tecnología'], [
        ['LGE 1970', 'EGB, BUP. Obligatoria hasta los 14', 'Pretecnología en EGB'],
        ['LOECE 1980', 'No entró en vigor', '—'],
        ['LODE 1985', 'Colegios concertados', '—'],
        ['LOGSE 1990', 'ESO. Obligatoria hasta los 16', 'Nace la asignatura, con mucho taller'],
        ['LOPEG 1995', 'Gobierno de los centros. Rechazo sindical', '—'],
        ['LOCE 2002', 'No llegó a aplicarse', 'Concreta los temas y añade informática'],
        ['LOE 2006', 'Educación para la Ciudadanía', 'Defiende lo práctico, pero sigue el temario teórico'],
        ['LOMCE 2013', 'Reválidas. Religión con plena validez', 'En Madrid, TPR: 2 horas y más temario'],
        ['LOMLOE 2020', 'Modifica la LOE. Sin jerarquía de materias', 'Tecnología y Digitalización']]) +
      '<h3>Normas de la LOMLOE</h3>' + ul([
        '<strong>RD 217/2022:</strong> ESO. <strong>RD 243/2022:</strong> Bachillerato. <strong>RD 984/2021:</strong> evaluación, promoción y titulación.',
        '<strong>En Madrid:</strong> Decreto 65/2022 (ESO) y Decreto 64/2022 (Bachillerato).']) +
      '<h3>La asignatura en Madrid</h3>' + table(['Curso', 'LOMCE', 'LOMLOE'], [
        ['1.º ESO', 'TPR (2 h)', 'Ciencias de la Computación (2 h, optativa)'],
        ['2.º ESO', 'TPR (2 h)', 'Tecnología y Digitalización (3 h). Optativa: Ciencias de la Computación (2 h)'],
        ['3.º ESO', 'TPR (2 h)', 'Tecnología y Digitalización (2 h)'],
        ['4.º ESO', 'Tecnología (3 h)', 'Tecnología (3 h) y Digitalización (3 h)'],
        ['Bachillerato', 'Tecnología Industrial (2 h) y TIC (4 h)', 'Tecnología e Ingeniería I y II (4 h)']]) },
    { title: 'Programación didáctica y TFM', html:
      '<h3>Partes de la programación</h3><ol>' + ['Introducción: justificación, contextualización y marco teórico', 'Objetivos de etapa y competencias clave', 'Currículo en unidades: situaciones de aprendizaje', 'Metodología y recursos', 'Evaluación', 'Atención a la diversidad', 'Actividades complementarias y extraescolares', 'Elementos transversales', 'Evaluación de la práctica docente', 'Referencias bibliográficas'].map(x => `<li>${x}</li>`).join('') + '</ol>' +
      '<h3>No confundas</h3>' + ul([
        '<strong>Justificación:</strong> por qué programo así. <strong>Contextualización:</strong> dónde y para quién. <strong>Marco teórico:</strong> base de lo innovador.',
        '<strong>Criterios de evaluación:</strong> vienen en el Decreto. <strong>Criterios de calificación:</strong> los porcentajes de la nota.',
        '<strong>Elementos transversales:</strong> salud, vial, paz, consumidor, medioambiente e igualdad de género.']) +
      '<h3>La evaluación es…</h3>' + ul(['<strong>Continua:</strong> detecta las dificultades cuando aparecen.', '<strong>Integradora:</strong> cuenta con el resto de asignaturas.', '<strong>Formativa:</strong> sirve para mejorar.', '<strong>Diversa:</strong> atiende a cada alumno.']) +
      '<h3>TFM</h3>' + ul(['Entre 6000 y 20 000 palabras, sin anexos.', 'Resumen de 250 a 300 palabras y 5 palabras clave.', 'Citas en formato APA.', 'Defensa: 4 minutos de exposición y 15 de debate.']) }
  ];

  window.SUBJECT_DATA = window.SUBJECT_DATA || {};
  window.SUBJECT_DATA['didtec'] = {
    id: 'didtec', name: 'Didáctica de la Tecnología', full: 'Didáctica de la Tecnología',
    icon: '🛠️', color: '#0e7490', questions: list, summaries
  };
})();
