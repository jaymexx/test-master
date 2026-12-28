// Psicología del Desarrollo: cómo resolver el caso del examen y casos probables con respuesta corta.
// Enunciados inventados. Basado en el temario y en los tres estudios de caso del foro. Cargar después de data/psicologia.js.
(() => {
  const S = window.SUBJECT_DATA && window.SUBJECT_DATA['psicologia'];
  if (!S) return;
  S.summaryTab = 'Caso práctico';

  const P = ['1. ¿Qué le pasa?', '2. ¿Por qué? Causas y teoría', '3. ¿Qué harías en el aula?', '4. Familia, centro y seguimiento'];
  const ul = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  const table = (head, rows) => `<div class="table-wrap fit"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i ? c : `<strong>${c}</strong>`}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const porAlumno = (head, rows) => head.slice(1).map((h, c) => `<h3>${h}</h3>` + table(['Punto', 'Resumen'], rows.map(r => [r[0], r[c + 1]]))).join('');
  const caso = (title, porque, enunciado, answers, clave) => ({
    title,
    html: `<p class="muted small">${porque}</p><p><em>${enunciado}</em></p>` +
      '<p class="muted small">Piensa la respuesta antes de abrir cada parte. Las cuatro juntas forman la respuesta completa.</p>' +
      answers.map((a, i) => `<details class="qa"><summary><span>${P[i]}</span></summary><div class="ans">${a}</div></details>`).join('') +
      `<p class="note"><strong>Para recordar:</strong> ${clave}</p>`
  });

  S.summaries = [
    {
      title: '⭐ Cómo resolver cualquier caso',
      html:
        '<p class="note">El caso vale el <strong>50 % del examen</strong>. No se sabe cuál caerá, así que apréndete esta plantilla: sirve para todos.</p>' +
        '<h3>Los 5 pasos</h3><ol>' +
        '<li><strong>Qué pasa.</strong> Di el problema y copia 2 o 3 datos del enunciado que lo demuestran.</li>' +
        '<li><strong>Por qué.</strong> Causas personales, familiares y escolares. Nombra un autor o una teoría.</li>' +
        '<li><strong>Qué quiero lograr.</strong> Uno o dos objetivos concretos.</li>' +
        '<li><strong>Qué hago.</strong> Medidas con el alumno, el aula, la familia y el centro.</li>' +
        '<li><strong>Cómo lo compruebo.</strong> Quién revisa, cuándo y con qué indicadores.</li></ol>' +
        '<h3>Plantilla para redactar</h3>' +
        '<p>«El alumno presenta un posible problema de <strong>___</strong>, porque <strong>___</strong> (datos). Puede deberse a <strong>___</strong>. Según <strong>___</strong> (autor), <strong>___</strong>. Mi objetivo sería <strong>___</strong>. En el aula, <strong>___</strong>. Con la familia, <strong>___</strong>. Me coordinaría con <strong>Orientación</strong> para <strong>___</strong>. Revisaría los avances <strong>___</strong> con <strong>___</strong>.»</p>' +
        '<h3>Reparto orientativo de una hora</h3>' +
        ul(['<strong>15 minutos:</strong> las 20 preguntas de test.', '<strong>5 minutos:</strong> leer el caso, subrayar datos y hacer un esquema.', '<strong>30 minutos:</strong> redactar, más o menos una cara.', '<strong>10 minutos:</strong> repasar.']) +
        '<h3>Qué suma y qué resta</h3>' +
        ul([
          '<strong>Suma:</strong> medidas concretas. «Dividiré la tarea en tres pasos» es mejor que «le ayudaré».',
          '<strong>Suma:</strong> usar palabras del temario: autoeficacia, atribuciones, refuerzo, metacognición.',
          '<strong>Resta:</strong> diagnosticar. Eres docente: di «posible» o «indicios», y deriva a Orientación.',
          '<strong>Resta:</strong> culpar al alumno o a la familia, o proponer solo castigos.'])
    },
    {
      title: '⭐ ¿Qué teoría uso? Chuleta',
      html:
        '<p>Con una o dos bien explicadas basta.</p>' +
        table(['Si el caso habla de…', 'Usa', 'Idea'], [
          ['«No valgo para esto»', 'Bandura: autoeficacia', 'Si no me creo capaz, no lo intento'],
          ['«Fue mala suerte»', 'Atribuciones', 'Mejor atribuir el éxito y el fracaso a lo que controlo: esfuerzo y estrategia'],
          ['Aburrimiento, desinterés', 'Motivación: valor, expectativa y afecto', 'Para qué sirve, si puedo y cómo me siento'],
          ['Molesta en clase', 'Skinner: refuerzo', 'Se repite lo que se refuerza, también la atención'],
          ['Necesita apoyo para avanzar', 'Vygotsky: desarrollo próximo', 'Con ayuda llega más lejos. La ayuda se va retirando'],
          ['Tiene lagunas', 'Ausubel: significativo', 'Partir de lo que ya sabe'],
          ['Estudia mal', 'Zimmerman y metacognición', 'Planificar, supervisar y evaluar el propio estudio'],
          ['Busca su sitio', 'Erikson: identidad', 'En la adolescencia pesa mucho el grupo'],
          ['Problemas en casa', 'Bronfenbrenner', 'Familia y escuela se influyen: hay que coordinarlas'],
          ['Capaz, pero rinde poco', 'Renzulli: tres anillos', 'Capacidad, implicación y creatividad'],
          ['Vive una situación difícil', 'Resiliencia', 'Apoyarse en sus fortalezas y en un adulto cercano']])
    },
    {
      title: '⭐ Los tres casos del foro, resumidos',
      html:
        porAlumno(['', 'Carmen, 13 años', 'Pablo, 15 años', 'Estefanía, 15 años'], [
          ['Problema', 'Fracaso escolar', 'Baja motivación', 'Acoso escolar'],
          ['Señales', 'Suspende 6, se bloquea al preguntarle, no quiere ir a clase', 'No atiende, no hace tareas, no molesta', 'Pesadillas, vómitos, insultos y amenazas, deja de ir a clase'],
          ['Causas', 'Cambio a un centro muy exigente, repetición, baja autoeficacia, presión en casa', 'Se ve poco capaz, busca no quedar mal, ve las tareas aburridas', 'Sin apoyos en el grupo, sobreprotección, respuesta débil del centro'],
          ['Ojo con', 'Su inteligencia es normal: no es falta de capacidad', 'Los profesores creían que no se podía hacer nada', 'Reñir en público al agresor empeoró el acoso'],
          ['Qué se hizo', 'Pensamientos positivos, relajación, técnicas de estudio, contrato con los padres, refuerzo de los profesores', 'Tareas a su medida, metas cortas, valorar el esfuerzo, autorregulación', 'Autoestima, asertividad, vuelta gradual con una compañera, trabajo con todo el grupo'],
          ['Resultado', 'Mejoran notas y participación', 'El texto da pautas, no resultados', 'Vuelve a clase y se integra']]) +
        '<h3>Lo que tienen en común</h3>' +
        ul(['Se <strong>recoge información</strong> de alumno, familia y profesorado antes de actuar.', 'Hay <strong>varias causas</strong>, no una sola.', 'Se actúa <strong>a la vez</strong> con el alumno y con su entorno.'])
    },
    caso('Caso 1 · «Paso de estudiar» (motivación)',
      'Muy parecido al caso de Pablo del foro y entra en el Tema 4.',
      'Hugo, de 15 años, cursa 3.º de ESO. No molesta, pero no atiende ni entrega tareas. Dice: «Da igual lo que haga, voy a suspender. Además, esto no sirve para nada». Sus profesores creen que podría aprobar si se esforzara.', [
        'Hugo muestra indicios de <strong>baja motivación académica</strong>. No parece un problema de capacidad: no hace las tareas, no espera aprobar y no ve utilidad en lo que estudia. Que no moleste hace que el problema pase desapercibido.',
        'Fallan los tres componentes de la motivación. <strong>Expectativa:</strong> tiene baja <strong>autoeficacia</strong> (Bandura) y no se cree capaz. <strong>Valor:</strong> las tareas le parecen inútiles. <strong>Afectivo:</strong> cree que el resultado no depende de él, una <strong>atribución</strong> que le lleva a no esforzarse.',
        'Mi objetivo sería que entregara las tareas y comprobara que puede avanzar. Le pondría <strong>retos cortos y alcanzables</strong>, ni muy fáciles ni imposibles, relacionados con sus intereses y con <strong>opciones para elegir</strong>. Le daría <strong>feedback</strong> privado e inmediato sobre su esfuerzo y su estrategia, y trataría el error como parte del aprendizaje.',
        'Hablaría con él para conocer su punto de vista. Con la <strong>familia</strong> acordaría valorar el esfuerzo y no solo la nota. Pediría a <strong>Orientación</strong> que descartara otras dificultades y al equipo docente, criterios comunes. Revisaría cada dos semanas las tareas entregadas y su participación.'],
      'motivación = <strong>valor</strong> (¿para qué?), <strong>expectativa</strong> (¿puedo?) y <strong>afecto</strong> (¿cómo me siento?).'),
    caso('Caso 2 · «Soy la tonta de la clase» (fracaso escolar)',
      'Muy parecido al caso de Carmen del foro.',
      'Lucía, de 13 años, repite 1.º de ESO tras cambiar de centro. Ha suspendido seis materias. Cuando le preguntan en clase, se queda bloqueada y baja la cabeza. En casa discute a diario con su madre por los deberes. En Plástica y en Educación Física se siente segura.', [
        'Lucía presenta un <strong>fracaso escolar</strong> con <strong>ansiedad</strong> y <strong>bajo autoconcepto académico</strong>. Los datos son los seis suspensos, el bloqueo al preguntarle y las discusiones diarias. Que se sienta bien en otras materias indica que el malestar no es general.',
        'Pueden influir el cambio de centro, la repetición, las lagunas previas y la presión en casa. Tiene baja <strong>autoeficacia</strong> (Bandura). Además, evitar la tarea le quita la ansiedad: es un <strong>refuerzo negativo</strong> (Skinner) que mantiene el problema.',
        'Mi objetivo sería que recuperara la confianza y participara. Comprobaría su nivel y partiría de lo que sabe (<strong>Ausubel</strong>). Dividiría las tareas en pasos y <strong>no le preguntaría por sorpresa</strong>: empezaría en privado, después en grupo pequeño y al final ante la clase. La sentaría con una compañera que la apoye y elogiaría cada avance.',
        'Con la <strong>familia</strong> acordaría un horario de estudio, menos discusiones y reconocer los pequeños logros. Con <strong>Orientación</strong>, una evaluación, técnicas de estudio y control de la ansiedad. Seguimiento quincenal: veces que participa, tareas hechas y notas.'],
      'primero <strong>confianza</strong> y después exigencia. Pasos pequeños y éxito asegurado.'),
    caso('Caso 3 · «No quiero volver al instituto» (acoso escolar)',
      'Muy parecido al caso de Estefanía del foro. El acoso también salió en la actividad del Tema 1.',
      'Nora, de 14 años, era buena estudiante. Desde hace tres meses, varios compañeros la insultan, la excluyen del grupo de WhatsApp y le esconden sus cosas. Le duele la barriga por las mañanas, falta a clase y han bajado sus notas. Sus compañeros lo saben, pero nadie ha dicho nada.', [
        'Hay indicios de <strong>acoso escolar</strong>, porque se cumplen sus rasgos: es <strong>intencionado</strong>, se <strong>repite</strong> y hay <strong>desigualdad de fuerzas</strong> (varios contra una). Es verbal, social y digital. Ya le afecta: dolores, faltas y bajada del rendimiento.',
        'El acoso es un problema <strong>del grupo</strong>, no solo de dos personas. El agresor busca poder y recibe el <strong>refuerzo</strong> de quienes ríen o callan. La víctima queda aislada e indefensa. En la adolescencia, la aceptación de los iguales es clave para la <strong>identidad</strong> (Erikson).',
        'Lo primero es <strong>proteger a Nora</strong>: escucharla, creerla y no dejarla sola, pero sin prometerle secreto absoluto. No reñiría a los agresores en público, porque puede empeorar la situación. Con el grupo trabajaría la empatía, el papel de los <strong>observadores</strong> y el trabajo cooperativo, sin señalarla.',
        'Avisaría de inmediato a <strong>dirección y Orientación</strong> para activar el <strong>protocolo de acoso</strong>, con vigilancia en recreos y pasillos. Hablaría con las familias <strong>por separado</strong>. A Nora se le ofrecería apoyo en autoestima y asertividad; a los agresores, medidas educativas y control de su conducta. Seguimiento semanal al principio.'],
      '<strong>proteger, comunicar, activar el protocolo</strong> y trabajar con víctima, agresores y observadores. El texto del foro propone también mediación; úsala con prudencia y nunca mientras haya miedo o desigualdad.'),
    caso('Caso 4 · «Me aburro» (altas capacidades y bajo rendimiento)',
      'Entra en el Tema 2 y se relaciona con la actividad del Tema 3.',
      'Leo, de 14 años, cursa 2.º de ESO y tiene un CI de 138. Aprende rápido y hace preguntas muy complejas, pero saca notas justas, no entrega trabajos y no sabe organizarse. Dice que se aburre, y algunos compañeros lo llaman «empollón».', [
        'Leo tiene <strong>altas capacidades</strong> (CI de 130 o más) con <strong>rendimiento por debajo de lo esperado</strong>. Es alumnado con <strong>necesidad específica de apoyo educativo</strong>, aunque a menudo se piense que no necesita ayuda.',
        'Según <strong>Renzulli</strong>, hacen falta capacidad, <strong>implicación en la tarea</strong> y creatividad: aquí falla la implicación. Puede deberse a la falta de reto y a que nunca ha necesitado estrategias de estudio. También puede influir el deseo de encajar en el grupo.',
        'Mi objetivo sería aumentar su implicación y su organización. <strong>Reduciría lo que ya domina</strong> y le daría <strong>ampliación</strong>, no más ejercicios iguales: proyectos abiertos, investigación y elección de temas. Usaría trabajo cooperativo sin convertirlo en «el profesor» del grupo, y le enseñaría a planificar con fechas y una rúbrica.',
        'Con <strong>Orientación</strong> valoraría las medidas de enriquecimiento. Con la <strong>familia</strong>, que apoyen sus intereses sin exigir perfección. Con el grupo, que se respeten las diferencias. Revisaría cada mes las entregas, su interés y su integración.'],
      '<strong>más reto, no más cantidad</strong>. Tener altas capacidades no asegura buenas notas.'),
    caso('Caso 5 · «Estudio mucho y suspendo» (estrategias de aprendizaje)',
      'Entra en el Tema 4: autorregulación, metacognición y test ACRA.',
      'Sara, de 16 años, cursa 4.º de ESO. Dedica muchas horas a releer y memorizar el día antes. En los exámenes se queda en blanco y no sabe relacionar las ideas. Está desanimada: «No sé qué más hacer».', [
        'A Sara no le falta esfuerzo: le faltan <strong>estrategias de aprendizaje</strong> y <strong>autorregulación</strong>. Lo indican el estudio de última hora, la memorización sin comprender y que no sabe qué cambiar.',
        'Las cuatro escalas del <strong>ACRA</strong> ayudan a verlo: <strong>adquisición</strong> (solo relee), <strong>codificación</strong> (no relaciona), <strong>recuperación</strong> (se queda en blanco) y <strong>apoyo</strong> (no planifica y se desanima). Le falta <strong>metacognición</strong>: reflexionar sobre cómo aprende.',
        'Mi objetivo sería que planificara su estudio y comprendiera lo que aprende. Le enseñaría a hacerlo <strong>con ejemplos de mi materia</strong>: subrayar ideas clave, hacer esquemas y relacionar con lo que ya sabe (<strong>Ausubel</strong>). Practicaría <strong>preguntas de repaso</strong> sin mirar los apuntes. Primero lo haría yo en voz alta, después juntos y al final ella sola.',
        'Seguiría las tres fases de <strong>Zimmerman</strong>: planificar, realizar y reflexionar. Usaría un calendario semanal y un breve diario: «qué hice, qué funcionó y qué cambio». La <strong>familia</strong> facilitaría un lugar y un horario fijos. Con <strong>Orientación</strong> podría pasarse el ACRA al principio y al final.'],
      'no es <strong>más tiempo</strong>, sino <strong>mejor método</strong>. ACRA = adquirir, codificar, recuperar y apoyo.'),
    caso('Caso 6 · «Siempre está molestando» (conducta en clase)',
      'Entra en el Tema 3: refuerzo, castigo y modificación de conducta.',
      'Dani, de 14 años, interrumpe, hace bromas y se levanta durante las explicaciones. El grupo se ríe. El profesor lo expulsa del aula casi cada día, pero su conducta empeora. En el taller, cuando tiene una tarea práctica, trabaja bien.', [
        'Dani presenta <strong>conductas disruptivas</strong> en las explicaciones, pero no en las tareas prácticas. Por tanto, depende de la <strong>situación</strong>. Antes de actuar observaría qué ocurre <strong>antes</strong>, qué hace y qué consigue <strong>después</strong>.',
        'Según <strong>Skinner</strong>, una conducta se mantiene si se refuerza. Las risas son un <strong>refuerzo positivo</strong>. La expulsión puede ser un <strong>refuerzo negativo</strong>, porque le libra de una clase que le resulta pesada: se pretendía castigar y se está reforzando.',
        'Mi objetivo sería reducir las interrupciones y aumentar la participación adecuada. Pactaría <strong>pocas normas y claras</strong>, ignoraría las bromas leves (<strong>extinción</strong>) y elogiaría cuando participa bien. Haría explicaciones más cortas, con tareas prácticas, y le daría una <strong>responsabilidad</strong>. Un <strong>contrato de conducta</strong> recogería metas y recompensas.',
        'Hablaría con él en privado, no delante del grupo. Acordaría con el <strong>equipo docente</strong> una respuesta común y con la <strong>familia</strong>, los mismos objetivos. Pediría ayuda a <strong>Orientación</strong> si no mejora. Contaría las interrupciones por clase cada semana para ver si bajan.'],
      'pregúntate <strong>qué gana</strong> con esa conducta. Refuerzo = sube; castigo = baja.'),
    caso('Caso 7 · «Está en las nubes» (posible déficit de atención)',
      'El Tema 2 incluye los trastornos de atención, y uno de los textos del foro termina con el inicio de un capítulo sobre este tema.',
      'Álex, de 13 años, es tranquilo y educado. Se distrae con facilidad, olvida el material, deja los ejercicios a medias y comete errores por descuido. Oralmente demuestra que sabe. En casa ocurre lo mismo desde Primaria.', [
        'Álex muestra <strong>dificultades de atención y organización</strong>: olvidos, tareas a medias y descuidos, en clase y en casa desde hace años. Podrían ser indicios de un <strong>déficit de atención sin hiperactividad</strong>. No me corresponde diagnosticarlo: lo derivaría a Orientación.',
        'No es vaguería ni falta de capacidad, ya que oralmente responde bien. Según el <strong>procesamiento de la información</strong>, la atención es el filtro de entrada: si falla, la información no llega bien a la memoria. Al no molestar, suele detectarse tarde.',
        'Mi objetivo sería que terminara las tareas y anotara lo importante. Lo sentaría <strong>cerca de mí y lejos de distracciones</strong>. Daría <strong>instrucciones cortas, de una en una</strong> y por escrito, y dividiría las tareas con pausas. Usaría agenda, listas de comprobación y apoyos visuales. En los exámenes, más tiempo y preguntas bien separadas.',
        '<strong>Orientación</strong> haría la evaluación y, si procede, propondría la derivación sanitaria. Con la <strong>familia</strong>, rutinas y revisión diaria de la agenda. Con el <strong>equipo docente</strong>, las mismas pautas en todas las materias. Revisión mensual de tareas terminadas y material olvidado.'],
      'decir «<strong>posible</strong>» y derivar. Cambiar la <strong>forma</strong> de la tarea, no el nivel: adaptación no significativa.'),
    caso('Caso 8 · «Me siento sola» (autoestima y aislamiento)',
      'Entra en el Tema 1: identidad, autoconcepto y resiliencia. La actividad del Tema 1 preguntaba por la falta de apoyo social.',
      'Marta, de 15 años, está muy callada desde la separación de sus padres. Pasa los recreos sola, critica su aspecto y ha bajado sus notas. En una redacción escribe: «Nadie me echaría de menos».', [
        'Marta presenta <strong>aislamiento</strong>, <strong>baja autoestima</strong> y malestar emocional tras un cambio familiar. La frase de la redacción es una <strong>señal de alarma</strong>: hay que tomarla en serio y comunicarla <strong>ese mismo día</strong>.',
        'Está en la etapa de <strong>búsqueda de identidad</strong> (Erikson), en la que pesan la imagen corporal y la opinión de los demás. La separación afecta también a la escuela, porque los entornos se relacionan (<strong>Bronfenbrenner</strong>). El enfoque de <strong>resiliencia</strong> invita a buscar sus fortalezas y apoyos.',
        'Hablaría con ella en privado, <strong>escuchando sin juzgar</strong> y explicándole que debo pedir ayuda. No la dejaría sola si hay riesgo. En el aula formaría <strong>grupos pequeños elegidos por mí</strong>, con un papel para cada uno. Le daría tareas en las que destaque y flexibilidad temporal con las entregas.',
        'Avisaría de inmediato a <strong>Orientación y dirección</strong> para valorar el riesgo, contactar con la familia y activar el protocolo si procede. Pediría a <strong>ambos progenitores</strong> pautas comunes. Yo sería un adulto de referencia, con una charla breve cada semana. Observaría su relación con el grupo, su ánimo y su asistencia.'],
      'si hay riesgo, <strong>nunca guardar el secreto</strong>. Primero seguridad, después las notas.'),
    caso('Caso 9 · «No entiende las bromas» (autismo en el aula)',
      'El Tema 2 tiene una tabla sobre el trastorno del espectro autista.',
      'Iván, de 12 años, está diagnosticado de trastorno del espectro autista sin discapacidad intelectual. Conoce todo sobre trenes y tiene muy buena memoria. Se angustia con los cambios de horario, toma las bromas al pie de la letra y trabaja mal en grupo.', [
        'Iván tiene <strong>necesidades educativas especiales</strong> asociadas al TEA. Presenta dificultades en la <strong>interacción social</strong>, poca flexibilidad ante los cambios e intereses muy concretos. También tiene fortalezas: memoria y concentración en lo que le interesa.',
        'No es mala educación ni falta de interés. Le cuesta interpretar emociones, dobles sentidos y normas no escritas. La falta de <strong>previsión</strong> le genera ansiedad. Con los apoyos adecuados puede avanzar (<strong>Vygotsky</strong>).',
        'Mi objetivo sería que participara con seguridad. <strong>Anticiparía</strong> los cambios y pondría un horario visual. Daría normas claras, instrucciones literales y un tono tranquilo. Estructuraría la tarea en pasos y usaría sus intereses. En los grupos tendría un <strong>rol concreto</strong> y un <strong>compañero de apoyo</strong>.',
        '<strong>Orientación</strong> coordinaría los apoyos y las habilidades sociales. Con la <strong>familia</strong> compartiría qué le calma y qué le altera. Con el grupo fomentaría el respeto, sin contar su diagnóstico sin permiso. Revisión mensual: participación, momentos de ansiedad y relaciones.'],
      '<strong>anticipar, estructurar y hablar claro</strong>.')
  ];
})();
