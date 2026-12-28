// Sociología: esquema de teorías de la profesora, simplificado, y preguntas «¿quién lo diría?».
// Cargar después de data/sociologia.js.
(() => {
  const S = window.SUBJECT_DATA && window.SUBJECT_DATA['sociologia'];
  if (!S) return;

  // ---------------------------------------------------------------- PREGUNTAS
  const list = [];
  // La primera opción es la correcta; aquí se reparte su posición para que no salga siempre la A.
  const add = (tag, q, options, exp) => {
    const n = list.length, answer = n % options.length;
    const opts = options.slice(1);
    opts.splice(answer, 0, options[0]);
    list.push({ id: 'st' + (n + 1), section: 'Teorías: ¿quién lo diría?', tag, q, options: opts, answer, exp });
  };
  const who = (...a) => add('¿Quién lo diría?', ...a);
  const caso = (q, ...a) => add('Caso Iker y Ana', `Iker, hijo de obreros, deja los estudios. Ana, hija de médicos, va a la universidad. ${q}`, ...a);
  const cl = (...a) => add('Clasificar', ...a);
  const ci = (...a) => add('Teoría sociológica', ...a);

  who('«La escuela nos enseña normas y valores comunes para que la sociedad se mantenga unida».',
    ['Durkheim', 'Collins', 'Boudon', 'Giroux'],
    'Durkheim: la escuela es una institución socializadora al servicio de la cohesión social, el control social y la reproducción cultural.');
  who('«La escuela es neutral: reparte los puestos de trabajo según el mérito de cada uno».',
    ['Parsons', 'Bourdieu', 'Althusser', 'Gramsci'],
    'Parsons (teoría funcionalista): asignación meritocrática y con igualdad de oportunidades. Los otros tres son conflictualistas: para ellos el mérito es solo apariencia.');
  who('«Un título no demuestra lo que sabes: sirve para justificar tu posición de clase».',
    ['Collins', 'Parsons', 'Durkheim', 'Freire'],
    'Collins (teoría credencialista): las credenciales no acreditan conocimientos, sino que justifican las posiciones de clase.');
  who('«La escuela es una máscara: hace pasar por mérito una desigualdad que se hereda».',
    ['Bourdieu', 'Parsons', 'Boudon', 'Durkheim'],
    'Bourdieu (teoría de la reproducción): la escuela enmascara la reproducción social.');
  who('«La escuela es un aparato del Estado que prepara a los trabajadores para integrarse sin conflicto en el capitalismo».',
    ['Althusser', 'Durkheim', 'Berger y Luckmann', 'Boudon'],
    'Althusser (aparatos ideológicos del Estado). La pista es «aparato» junto con «Estado» y «mano de obra».');
  who('«Los dominados aceptan las relaciones desiguales de poder porque han hecho suyos los valores de la clase dominante».',
    ['Gramsci', 'Parsons', 'Boudon', 'Fernández Enguita'],
    'Gramsci (teoría de la hegemonía). La pista es el consenso: se domina convenciendo, no por la fuerza.');
  who('«Las reglas de la escuela las hemos construido las personas, así que también podemos cambiarlas».',
    ['Berger y Luckmann', 'Althusser', 'Durkheim', 'Parsons'],
    'Corriente construccionista: hay conflicto y ventajas de unos grupos sobre otros, pero no estamos absolutamente determinados.');
  who('«La escuela nos hace interiorizar jerarquías útiles para los roles productivos, pero no somos meros sujetos pasivos».',
    ['Fernández Enguita', 'Althusser', 'Parsons', 'Boudon'],
    'Fernández Enguita, dentro del construccionismo. Reconoce la influencia de la escuela, como los marxistas, pero añade que no somos pasivos.');
  who('«La educación puede mantener ingenuo al educando o ayudarle a cuestionar la realidad y transformarla».',
    ['Freire', 'Durkheim', 'Boudon', 'Collins'],
    'Freire (pedagogía crítica): la educación puede ser práctica de dominación o servir para transformar la realidad.');
  who('«Profesores y alumnos pueden rechazar y desafiar los intentos de dominación».',
    ['Giroux', 'Althusser', 'Gramsci', 'Parsons'],
    'Giroux (teoría de la resistencia). Althusser y Gramsci también hablan de dominación, pero no ponen el acento en la capacidad de resistir.');
  who('«Cada uno decide si le compensa seguir estudiando según los costes y los beneficios».',
    ['Boudon', 'Bourdieu', 'Durkheim', 'Gramsci'],
    'Boudon (teoría de la elección racional), dentro del individualismo metodológico.');

  caso('¿Cómo lo explicaría Bourdieu?',
    ['La escuela valora la cultura que Ana ya traía de casa.', 'Ana ha demostrado más mérito que Iker.', 'A Iker no le compensa el coste de seguir.', 'Iker todavía no ha tomado conciencia de su opresión.'],
    'Reproducción: la escuela hace pasar por mérito una ventaja heredada. La del mérito sería de Parsons; la del coste, de Boudon; la de la conciencia, de Freire.');
  caso('¿Cómo lo explicaría Parsons?',
    ['Ana ha demostrado más capacidad y esfuerzo en una selección justa.', 'La escuela disimula una desigualdad que se hereda.', 'El sistema necesita que Iker acepte su puesto.', 'El título de Ana solo justifica su posición de clase.'],
    'Para Parsons, la escuela selecciona por mérito y con igualdad de oportunidades. Las demás opciones son conflictualistas: Bourdieu, Althusser y Collins.');
  caso('¿Cómo lo explicaría Boudon?',
    ['A la familia de Iker no le compensa que siga estudiando.', 'La clase dominante ha convencido a Iker de que ese es su sitio.', 'La escuela exige una cultura que Iker no tiene.', 'El Estado usa la escuela para formar obreros dóciles.'],
    'Boudon se fija en la decisión individual, tomada desde desigualdades de partida y en base a coste-beneficio. Las demás son de Gramsci, Bourdieu y Althusser.');
  caso('Iker dice: «La universidad no es para gente como yo, es lo normal». ¿Qué autor vería ahí el consenso de los dominados?',
    ['Gramsci', 'Boudon', 'Parsons', 'Giroux'],
    'Hegemonía: Iker acepta como natural la visión de la clase dominante. La palabra clave es «consenso».');
  caso('Su profesora organiza con él y sus compañeros una protesta contra un sistema que les parece injusto. ¿Con qué teoría encaja?',
    ['La resistencia (Giroux)', 'La hegemonía (Gramsci)', 'El funcionalismo (Parsons)', 'La elección racional (Boudon)'],
    'Profesores y alumnos desafían la dominación y contribuyen a revertir las desigualdades: teoría de la resistencia.');

  cl('¿Qué separa a los estructuralistas de los no estructuralistas?',
    ['Si creen que las estructuras nos determinan.', 'Si creen que la escuela debe ser pública.', 'Si estudian el pasado o el presente.', 'Si están a favor o en contra de los exámenes.'],
    'Para los estructuralistas, unas estructuras invisibles determinan nuestra acción y nuestro destino. Los no estructuralistas defienden la agencia social.');
  cl('¿Qué es la «agencia social»?',
    ['La capacidad de los sujetos para transformar las estructuras y la realidad.', 'El organismo del Estado que reparte las ayudas sociales.', 'La fuerza de las estructuras sobre los individuos.', 'El conjunto de títulos que tiene una persona.'],
    'Es la idea que distingue a los no estructuralistas. «Agencia» significa aquí capacidad de actuar, no una oficina.');
  cl('Funcionalistas y conflictualistas son estructuralistas. ¿En qué se diferencian?',
    ['En si la meritocracia es real o aparente.', 'En si existen o no las estructuras sociales.', 'En si la escuela legitima o no las diferencias.', 'En si la sociología es o no una ciencia.'],
    'Los dos creen en las estructuras y los dos dicen que la escuela legitima las diferencias. Para los funcionalistas el reparto es justo; para los conflictualistas solo lo parece.');
  cl('¿Qué grupo contiene solo autores conflictualistas?',
    ['Collins, Bourdieu, Althusser y Gramsci', 'Durkheim, Parsons, Collins y Bourdieu', 'Freire, Giroux, Althusser y Gramsci', 'Boudon, Bourdieu, Collins y Parsons'],
    'Freire y Giroux también denuncian la dominación, pero son no estructuralistas: creen que se puede transformar.');
  cl('En el esquema de la profesora, ¿qué dos autores aparecen como neomarxistas?',
    ['Althusser y Gramsci', 'Bourdieu y Collins', 'Durkheim y Parsons', 'Freire y Boudon'],
    'Bourdieu tiene influencia marxista, pero no exclusivamente: se le sitúa en la Sociología Crítica.');
  cl('¿Qué corriente NO presta atención a las estructuras ni a la dominación?',
    ['El individualismo metodológico', 'La pedagogía crítica', 'El construccionismo', 'El neomarxismo'],
    'Explica todo por aspectos individuales: metas, creencias y acciones. Su autor en la asignatura es Boudon.');
  cl('Bourdieu y Boudon explican por qué fracasan más los niños desfavorecidos. ¿En qué pone el acento cada uno?',
    ['Bourdieu, en la cultura de clase; Boudon, en las decisiones.', 'Bourdieu, en las decisiones; Boudon, en la cultura de clase.', 'Los dos, en la inteligencia heredada.', 'Bourdieu, en los títulos; Boudon, en la ideología.'],
    'Es la pareja que más se confunde por el parecido de los nombres. Bourdieu: reproducción. Boudon: elección racional.');

  ci('Las teorías sociológicas de la asignatura intentan explicar:',
    ['Cómo funciona el mundo social.', 'Cómo debería ser la sociedad.', 'Qué partido político tiene razón.', 'Cómo es un país en un momento concreto.'],
    'No son propuestas políticas ni descripciones de un momento, sino aproximaciones a la naturaleza y las dinámicas del mundo social.');
  ci('Dos teorías sociológicas explican de forma distinta el mismo hecho. Según la profesora, eso significa que:',
    ['Hay desacuerdo, como en todas las ciencias.', 'La sociología no es una ciencia.', 'Una de las dos ha inventado los datos.', 'Las teorías no se pueden refutar.'],
    'Puede haber sesgos, pero la falta de acuerdo ocurre en todas las ciencias. Las teorías parten de datos empíricos y se pueden refutar con otros nuevos.');

  S.questions = S.questions.concat(list);

  // ---------------------------------------------------------------- RESÚMENES
  const table = (head, rows) => `<div class="table-wrap fit"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const qa = (q, a) => `<details class="qa"><summary><span>${q}</span></summary><div class="ans">${a}</div></details>`;

  S.summaries = [
    {
      title: 'Teorías 1 · Clasifícalas con 3 preguntas',
      html:
        '<p class="note">Es el esquema de la profesora, simplificado. Apréndete primero este árbol y después los autores.</p>' +
        '<h3>1. ¿La sociedad nos determina?</h3><ul>' +
        '<li><strong>Sí → estructuralistas.</strong> Pasa a la pregunta 2.</li>' +
        '<li><strong>No del todo → no estructuralistas.</strong> Hay <strong>agencia social</strong>: podemos transformar las estructuras. Pasa a la pregunta 3.</li></ul>' +
        '<h3>2. Estructuralistas: ¿la escuela es justa?</h3><ul>' +
        '<li><strong>Sí, premia el mérito → funcionalistas:</strong> Durkheim, Parsons.</li>' +
        '<li><strong>Solo en apariencia → conflictualistas:</strong> Collins, Bourdieu y los neomarxistas Althusser y Gramsci.</li></ul>' +
        '<h3>3. No estructuralistas: ¿en qué se fijan?</h3><ul>' +
        '<li><strong>En que podemos cambiar las reglas → construccionistas:</strong> Berger y Luckmann, Fernández Enguita.</li>' +
        '<li><strong>En que la educación puede liberar → pedagogía crítica:</strong> Freire, Giroux.</li>' +
        '<li><strong>En lo que decide cada uno → individualismo metodológico:</strong> Boudon.</li></ul>'
    },
    {
      title: 'Teorías 2 · Una palabra y una frase por autor',
      html:
        '<p class="muted small">Tapa la tercera columna e intenta decir la frase en voz alta.</p>' +
        table(['Autor', 'Palabra clave', '«La escuela…»'], [
          ['<strong>Durkheim</strong>', 'Cohesión', 'nos socializa para vivir juntos'],
          ['<strong>Parsons</strong>', 'Mérito', 'reparte los puestos de forma justa'],
          ['<strong>Collins</strong>', 'Títulos', 'da credenciales que justifican tu clase'],
          ['<strong>Bourdieu</strong>', 'Reproducción', 'disimula que la desigualdad se hereda'],
          ['<strong>Althusser</strong>', 'Aparato ideológico', 'prepara trabajadores que no protestan'],
          ['<strong>Gramsci</strong>', 'Hegemonía', 'logra que los dominados estén de acuerdo'],
          ['<strong>Berger y Luckmann</strong>', 'Construcción', 'tiene reglas que podemos cambiar'],
          ['<strong>Fernández Enguita</strong>', 'No pasivos', 'nos influye, pero no somos marionetas'],
          ['<strong>Freire</strong>', 'Liberación', 'puede dominar o abrir los ojos'],
          ['<strong>Giroux</strong>', 'Resistencia', 'es un lugar donde plantar cara'],
          ['<strong>Boudon</strong>', 'Coste-beneficio', 'es una opción que cada uno valora']
        ]) +
        '<h3>Parejas que se confunden</h3><ul>' +
        '<li><strong>Parsons y los conflictualistas:</strong> ambos dicen que la escuela legitima las diferencias. Para Parsons el reparto es justo; para los otros, solo lo parece.</li>' +
        '<li><strong>Bourdieu y Boudon:</strong> en Bourdieu pesa la cultura de clase; en Boudon, la decisión.</li>' +
        '<li><strong>Althusser y Gramsci:</strong> Althusser habla del aparato del Estado; Gramsci, del consenso.</li>' +
        '<li><strong>Freire y Giroux:</strong> Freire quiere tomar conciencia; Giroux, resistir.</li></ul>' +
        '<p class="muted small">Las frases están simplificadas para memorizar. Si tienes que redactar, usa los términos de la profesora.</p>'
    },
    {
      title: 'Teorías 3 · Un mismo caso para todos: Iker y Ana',
      html:
        '<p class="note">Iker, hijo de obreros, deja los estudios. Ana, hija de médicos, va a la universidad. <strong>¿Por qué?</strong></p>' +
        '<p class="muted small">Piensa la respuesta de cada autor antes de abrirla. El caso es inventado, para practicar.</p>' +
        qa('Durkheim', 'No se centra en quién gana o pierde: la escuela ha transmitido a los dos las normas y valores comunes que mantienen unida la sociedad.') +
        qa('Parsons', 'Ana ha demostrado más mérito en una selección justa y con igualdad de oportunidades.') +
        qa('Collins', 'El título de Ana no prueba que sepa más: sirve para justificar su posición de clase.') +
        qa('Bourdieu', 'La escuela valora la cultura que Ana ya traía de casa y hace que parezca mérito.') +
        qa('Althusser', 'La escuela, como aparato ideológico del Estado, prepara a Iker para ocupar su puesto sin conflicto.') +
        qa('Gramsci', 'Iker acepta la situación como normal: «esto no es para mí». Es el consenso de los dominados.') +
        qa('Berger y Luckmann', 'El origen pesa, pero no lo decide todo: se pueden cambiar las reglas para que haya más movilidad social.') +
        qa('Fernández Enguita', 'La escuela le ha hecho interiorizar jerarquías, pero Iker no es un sujeto pasivo.') +
        qa('Freire', 'Una educación crítica ayudaría a Iker a cuestionar su realidad y a transformarla.') +
        qa('Giroux', 'Iker y sus profesores pueden rechazar y desafiar esa dominación.') +
        qa('Boudon', 'Parten de situaciones distintas, y a la familia de Iker no le compensa que siga estudiando.')
    },
    {
      title: 'Teorías 4 · Qué es una teoría sociológica',
      html:
        '<ol><li>Explica <strong>cómo funciona</strong> el mundo social, no cómo debería ser. No es una propuesta política.</li>' +
        '<li>La sociología es una <strong>ciencia</strong> y se basa en <strong>datos empíricos</strong>.</li>' +
        '<li>Una teoría parte de un hecho y le da una explicación coherente. Ejemplo: los niños de origen desfavorecido sufren más fracaso escolar; Bourdieu y Boudon intentan explicar por qué.</li>' +
        '<li>Se puede <strong>revisar y refutar</strong> con datos nuevos, como en cualquier ciencia.</li>' +
        '<li>Que haya <strong>desacuerdos o sesgos</strong> no la hace menos científica.</li>' +
        '<li>Las teorías <strong>no se sustituyen</strong> unas a otras: conviven, y sus límites son difusos.</li></ol>'
    }
  ].concat(S.summaries);
})();
