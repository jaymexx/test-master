// Organización Educativa: casos prácticos 1 a 4 con respuestas modelo (4-5 líneas cada una).
// Se añaden al principio del resumen de la asignatura. Cargar después de data/organizacion.js.
(() => {
  const S = window.SUBJECT_DATA && window.SUBJECT_DATA['organizacion'];
  if (!S) return;

  const P = [
    '1. ¿Qué documentos de la organización escolar, y legislación o protocolos consultarías?',
    '2. ¿Qué órganos de gobierno, de participación y externos estarían implicados?',
    '3. Como tutor, ¿qué acciones acometerías dentro de tu grupo?',
    '4. ¿Qué acciones acometerías con las familias de los implicados? ¿Y con las de los no implicados?'
  ];

  const caso = (enunciado, answers) =>
    `<p><em>${enunciado}</em></p>` +
    '<p class="muted small">Toca cada pregunta para ver la respuesta. Intenta decirla antes de abrirla.</p>' +
    answers.map((a, i) => `<details class="qa${i >= 2 ? ' exam' : ''}"><summary><span>${i >= 2 ? '<span class="star">EXAMEN</span>' : ''}${P[i]}</span></summary><div class="ans">${a}</div></details>`).join('');

  const casos = [
    {
      title: 'Caso 1 · Marihuana en el patio (CFGS Educación Infantil)',
      html: caso('En un IES-FP, en 2º del CFGS de Educación Infantil, un profesor de guardia de patio ve cómo un alumno le pasa a otro un paquete con más de 100 g de marihuana (sancionable por la LO 4/2015 de seguridad ciudadana).', [
        'Las <strong>normas de organización, funcionamiento y convivencia</strong> del centro y el <strong>Plan de convivencia</strong> (dentro del PEC); el <strong>Decreto 32/2019</strong> de convivencia de la Comunidad de Madrid; la <strong>LO 4/2015</strong> de seguridad ciudadana (tenencia en lugar público) y el <strong>Código Penal</strong>, porque más de 100 g puede indicar tráfico; el <strong>Plan Director</strong> para la convivencia y seguridad en los centros; y la <strong>LOPDGDD</strong> para tratar los datos con reserva. Comprobaría si los alumnos son mayores de edad.',
        '<strong>Gobierno:</strong> el director (impone las medidas) y la jefatura de estudios; el <strong>Consejo Escolar</strong> y su <strong>Comisión de convivencia</strong>; el Claustro, informado. <strong>Coordinación y participación:</strong> tutor, equipo docente, <strong>Departamento de Orientación</strong> y delegados. <strong>Externos:</strong> la <strong>Policía</strong> (a la que se entrega la sustancia; agentes del Plan Director), la <strong>Inspección educativa</strong> y los servicios de prevención de adicciones.',
        'Hablaría <strong>por separado y con discreción</strong> con los dos alumnos para escuchar su versión, recordarles las normas y las consecuencias, y los <strong>derivaría a Orientación</strong>. En el grupo <strong>no señalaría a nadie</strong>: haría una <strong>tutoría de prevención</strong> del consumo y sus riesgos (salud, legales y profesionales, ya que van a trabajar con niños), con apoyo de Orientación o del Plan Director. Reforzaría las normas de convivencia y haría <strong>seguimiento</strong> de los implicados y del clima del aula.',
        '<strong>Implicados:</strong> si son menores, <strong>reunión individual y urgente</strong> con cada familia (con jefatura u Orientación) para informar de los hechos, las medidas y la comunicación a la Policía, y acordar seguimiento y, si hace falta, derivación a un servicio de adicciones. Si son <strong>mayores de edad</strong>, se trata con el propio alumno y la familia solo se informa con su consentimiento. <strong>No implicados:</strong> no se dan nombres; como mucho, una comunicación general o una charla de prevención para familias.'
      ])
    },
    {
      title: 'Caso 2 · Robo de un móvil (3º ESO)',
      html: caso('En 3º de la ESO un alumno pilla a un compañero robando el móvil a otro; varios compañeros lo han visto. El alumno que lo robó reconoce los hechos y se muestra arrepentido.', [
        'Las <strong>normas de convivencia</strong> del centro (incluidas las del uso del móvil) y el <strong>Plan de convivencia</strong>; el <strong>Decreto 32/2019</strong> de la Comunidad de Madrid, que tipifica la falta y recoge el <strong>reconocimiento, el arrepentimiento y la reparación del daño como atenuantes</strong>; la <strong>LOMLOE</strong>; y, si la familia denuncia, la <strong>LO 5/2000 de responsabilidad penal del menor</strong> (a partir de 14 años). También la <strong>LOPDGDD</strong> para no difundir datos.',
        '<strong>Gobierno:</strong> la <strong>jefatura de estudios</strong> (recoge testimonios y tramita) y el <strong>director</strong> (impone la medida); la <strong>Comisión de convivencia</strong> del Consejo Escolar. <strong>Coordinación y participación:</strong> tutor, equipo docente, <strong>Orientación</strong> y delegado de clase. <strong>Externos:</strong> si la familia afectada denuncia, la <strong>Policía</strong> y la <strong>Fiscalía de Menores</strong>; la <strong>Inspección</strong> si hay reclamación contra la sanción.',
        'Hablaría <strong>por separado</strong> con el alumno que robó, con el afectado y con los testigos para aclarar los hechos, sin juicios públicos. Me aseguraría de que el <strong>móvil se devuelve</strong> y, valorando su arrepentimiento, propondría una <strong>medida reparadora</strong> (disculpa, <strong>mediación</strong> o tarea para la comunidad) además de la que decida la dirección. Con el grupo haría una <strong>tutoría</strong> sobre el respeto a lo ajeno y la confianza, <strong>sin etiquetar</strong> al compañero, y haría seguimiento.',
        '<strong>Implicados:</strong> reunión con cada familia <strong>por separado</strong>. A la del alumno que robó le explicaría los hechos, que lo ha reconocido, la medida y el plan de reparación, buscando su <strong>colaboración</strong>. A la del alumno afectado, lo ocurrido, la devolución del móvil y las medidas tomadas, y su <strong>derecho a denunciar</strong>. <strong>No implicados:</strong> no se informa con nombres; si el hecho trasciende, una comunicación general de que el centro actuó según sus normas.'
      ])
    },
    {
      title: 'Caso 3 · Autolesiones (4º ESO)',
      html: caso('Eres tutor de 4º de la ESO. Al terminar tu clase, un alumno te cuenta que está preocupado porque su mejor amigo tiene cortes autoinfligidos en los brazos.', [
        'El <strong>protocolo de la Comunidad de Madrid ante autolesiones y riesgo de suicidio</strong> en centros educativos; el <strong>Plan de Acción Tutorial</strong> y el Plan de convivencia del centro; la <strong>LOPIVI (LO 8/2021)</strong>, que obliga a comunicar y crea el <strong>coordinador de bienestar y protección</strong>; la <strong>LO 1/1996</strong> de protección jurídica del menor; y la <strong>LOPDGDD</strong>, porque son datos de salud. No es un asunto disciplinario: <strong>no hay sanción</strong>.',
        '<strong>Dentro del centro:</strong> el <strong>coordinador de bienestar y protección</strong>, el <strong>Departamento de Orientación</strong>, la <strong>dirección y la jefatura de estudios</strong>, y el equipo docente solo con la información necesaria. No pasa por la Comisión de convivencia ni el Consejo Escolar, por <strong>confidencialidad</strong>. <strong>Externos:</strong> servicios <strong>sanitarios</strong> (médico de familia o pediatra, salud mental infanto-juvenil), el <strong>112</strong> si hay riesgo inminente y <strong>Servicios Sociales</strong> si hubiera desprotección.',
        '<strong>Agradecería</strong> al alumno que me lo contara, lo tranquilizaría y le explicaría que <strong>no puedo guardar el secreto</strong> porque su amigo necesita ayuda. <strong>Ese mismo día</strong> informaría a Orientación y al coordinador de bienestar, y hablaría con el alumno afectado junto con Orientación, <strong>escuchando sin juzgar</strong> y sin exponerlo. En el grupo <strong>no contaría nada</strong> del caso: haría tutorías generales de <strong>educación emocional</strong> y de cómo y a quién pedir ayuda, y estaría atento a señales.',
        '<strong>Implicados:</strong> avisar a la familia del alumno <strong>ese mismo día</strong>, en una reunión con Orientación, con tacto y sin culpabilizar, para que acudan a su <strong>médico o a salud mental</strong>, y acordar coordinación y seguimiento. Si hubiera indicios de que el problema viene de casa, se activa el protocolo con <strong>Servicios Sociales</strong>. A la familia del amigo, si procede, que su hijo ha actuado bien. <strong>No implicados:</strong> no se les informa (<strong>confidencialidad</strong>); como mucho, actividades generales de bienestar emocional.'
      ])
    },
    {
      title: 'Caso 4 · Acoso con agresión a un alumno extranjero',
      html: caso('En la clase de la que eres tutor se ha dado un caso de acoso con agresión física: a un alumno de origen extranjero lo han encerrado en el baño y le han metido la cabeza en un retrete durante el recreo.', [
        'El <strong>protocolo contra el acoso escolar de la Comunidad de Madrid</strong> (Instrucciones de 2016 y sus anexos); el <strong>Decreto 32/2019</strong>, para el que el acoso y la agresión son faltas muy graves, agravadas por la <strong>discriminación por origen</strong> y por actuar en grupo; el <strong>Plan de convivencia</strong> y las normas del centro; la <strong>LOPIVI</strong>; la <strong>LO 5/2000</strong> si los agresores tienen 14 años o más; y el Código Penal (lesiones, trato degradante, posible delito de odio).',
        '<strong>Gobierno:</strong> el <strong>director</strong> (abre el protocolo, toma medidas urgentes e impone sanciones) y la <strong>jefatura de estudios</strong>; la <strong>Comisión de convivencia</strong> y el Consejo Escolar, informados. <strong>Coordinación y participación:</strong> <strong>coordinador de bienestar y protección</strong>, <strong>Orientación</strong>, tutor y equipo docente. <strong>Externos:</strong> la <strong>Inspección educativa</strong> (se le comunica el caso), servicios médicos si hay lesiones, <strong>Policía y Fiscalía de Menores</strong>, Servicios Sociales y mediadores interculturales.',
        'Primero, <strong>proteger a la víctima</strong>: atenderla, llevarla al médico si hace falta y asegurar que no queda sola en recreos ni baños. Comunicarlo enseguida a jefatura para <strong>abrir el protocolo</strong> y hablar por separado con víctima, agresores y testigos. Con el grupo, <strong>tutorías</strong> sobre acoso, el papel de los <strong>espectadores</strong>, la diversidad y la <strong>interculturalidad</strong>, más dinámicas de cohesión, <strong>alumnos ayudantes</strong> y un buzón anónimo. Después, <strong>seguimiento</strong> continuo.',
        '<strong>Familia de la víctima:</strong> reunión <strong>inmediata</strong> para informar, mostrar apoyo, explicar las medidas de protección y el protocolo, y su <strong>derecho a denunciar</strong>; con <strong>traductor o mediador intercultural</strong> si no dominan el idioma. <strong>Familias de los agresores:</strong> reuniones <strong>por separado</strong> para informar de los hechos, su gravedad y las sanciones, y buscar su implicación en medidas educativas y reparadoras. <strong>No implicados:</strong> sin nombres; comunicación general y sensibilización contra el acoso.'
      ])
    },
    {
      title: 'Plantilla para cualquier caso (preguntas 3 y 4)',
      html:
        '<p class="note">La profesora: las preguntas abiertas del examen salen de las <strong>preguntas 3 y 4 de los casos 1 a 4</strong>. Hay que responder en <strong>unas 5 líneas</strong>.</p>' +
        '<h3>Pregunta 3 · Acciones del tutor en el grupo</h3>' +
        '<ul><li><strong>Proteger y escuchar:</strong> atender primero a quien sufre el daño; hablar <strong>por separado</strong> con cada implicado y con los testigos.</li>' +
        '<li><strong>Comunicar:</strong> informar enseguida a jefatura de estudios, Orientación y, si hay un menor en riesgo, al coordinador de bienestar.</li>' +
        '<li><strong>Trabajar con el grupo sin señalar a nadie:</strong> una tutoría sobre el tema (prevención, respeto, acoso, emociones).</li>' +
        '<li><strong>Medidas educativas y reparadoras:</strong> mediación, disculpa, alumnos ayudantes.</li>' +
        '<li><strong>Seguimiento</strong> del alumno y del clima del aula.</li></ul>' +
        '<h3>Pregunta 4 · Familias</h3>' +
        '<ul><li><strong>Implicados:</strong> reunión <strong>individual y pronta</strong> con cada familia (con jefatura u Orientación) para informar de los hechos y las medidas, y buscar su <strong>colaboración</strong> y seguimiento.</li>' +
        '<li>Si hay una víctima, mostrar apoyo y recordar su <strong>derecho a denunciar</strong>.</li>' +
        '<li><strong>No implicados:</strong> <strong>confidencialidad</strong> (no dar nombres; protección de datos) y, como mucho, una comunicación general o actividades de sensibilización.</li>' +
        '<li>Ojo con los <strong>matices</strong>: alumnos <strong>mayores de edad</strong> (caso 1), datos de <strong>salud</strong> (caso 3), familia que <strong>no domina el idioma</strong> (caso 4).</li></ul>'
    }
  ];

  // Primero la plantilla (con el aviso de la profesora) y después los cuatro casos.
  S.summaries = [casos[4]].concat(casos.slice(0, 4), S.summaries);
})();
