// Disciplinas en Psicología del Desarrollo: 40 preguntas de verdadero o falso.
// Formato compacto: [afirmación, es verdadera, explicación opcional]
(() => {
  const VF = [
    ["La teoría psicoanalítica es una de las teorías generales del desarrollo.", true, ""],
    ["El tercer estadio en el desarrollo cognitivo del niño, según Piaget, es el operacional formal.", false, "El tercer estadio de Piaget es el de las operaciones concretas. El de las operaciones formales es el cuarto y último."],
    ["Para Erikson (1968), la edad de juego se corresponde con el estadio 3 del desarrollo de la identidad humana.", true, "El estadio 3 de Erikson es la edad de juego (iniciativa frente a culpa)."],
    ["Margaret Mead (1928) indica que el conflicto y la ruptura del adolescente con los valores de sus padres se deben al tipo de educación.", false, "Mead, tras su estudio en Samoa, sostiene que el conflicto adolescente no es universal: depende de la cultura en la que se crece."],
    ["La identidad es el conjunto de características físicas, intelectuales, afectivas y sociales que determinan la imagen que una persona tiene de sí misma.", false, "Esa es la definición de autoconcepto, no de identidad."],
    ["Según Limón y Carretero (1995), entre las habilidades que deben desarrollarse en Secundaria están las de razonamiento y las estrategias de aprendizaje.", true, ""],
    ["Las respuestas de un niño ante un concepto aprendido no varían en función de su desarrollo cognitivo.", false, "Sí varían: la forma de entender y responder ante un concepto depende del nivel de desarrollo cognitivo."],
    ["Según Erikson (1968), uno de los factores que intervienen en el desarrollo de la identidad es la historia personal.", true, ""],
    ["La ventana de Johari es un modelo explicativo de cómo codificamos las partes que conocemos de nosotros mismos.", false, "La ventana de Johari explica cómo nos conocemos en relación con los demás: lo que sabemos o no de nosotros y lo que saben o no los otros (áreas abierta, ciega, oculta y desconocida)."],
    ["El enfoque de resiliencia enfatiza el estudio de las fortalezas y los aspectos positivos presentes en el ser humano.", true, ""],
    ["Para Wallas el proceso creador se basa en 3 fases: preparación, iluminación y verificación.", false, "Wallas describe 4 fases: preparación, incubación, iluminación y verificación."],
    ["El CI de un alumno con alta capacidad es 128 o superior.", false, "Se considera alta capacidad intelectual a partir de un CI de 130."],
    ["El pensamiento creativo se relaciona con procesos cognitivos como la madurez y el pensamiento crítico.", true, ""],
    ["Los alumnos de Altas Capacidades son alumnos con necesidades educativas específicas de apoyo educativo.", true, "Las altas capacidades intelectuales son uno de los grupos de alumnado con necesidad específica de apoyo educativo (ACNEAE)."],
    ["El modelo teórico de retraso mental de la AAMR incluye los apoyos para valorar el funcionamiento individual.", true, ""],
    ["El desconocimiento de las metas facilita el empleo de la capacidad intelectual.", false, "Es al revés: conocer las metas facilita emplear la capacidad intelectual."],
    ["El modelo de intervención para alumnos con alta capacidad de Renzulli (1994) contempla tres variables: capacidad, implicación y creatividad.", true, "Es el modelo de los tres anillos: capacidad por encima de la media, implicación en la tarea y creatividad."],
    ["Para las teorías cognitivas, la inteligencia es un “motor”, un sistema de procesamiento de cuyo funcionamiento depende la mente humana.", false, ""],
    ["El CI de una persona con deficiencia mental es de 65 o inferior.", false, "El límite que se usa es un CI de 70 o inferior."],
    ["Los trastornos generalizados del desarrollo es una de las diferencias del alumnado por razones de salud.", false, ""],
    ["La metacognición es la capacidad de las personas para reflexionar sobre sus procesos de pensamiento y la forma en que aprenden.", true, ""],
    ["Los objetivos del aprendizaje es lo que el profesor desea obtener mediante el proceso de enseñanza-aprendizaje.", true, ""],
    ["El modelo educativo cognitivista se centra en el ser humano integral y aplica una metodología holística.", false, "Centrarse en la persona integral con una metodología holística es propio del modelo humanista, no del cognitivista."],
    ["Los componentes de la motivación académica son: valor, expectativa y afectivo.", true, ""],
    ["Existen dos tipos de motivación atendiendo al origen del estímulo: motivación intrínseca y motivación extrínseca.", false, ""],
    ["Las áreas que median el aprendizaje autorregulado son: la cognición, motivación y comportamiento.", false, "En el modelo de Pintrich son cuatro áreas: cognición, motivación, comportamiento y contexto."],
    ["Las estrategias motivacionales focalizan la atención y favorecen la motivación intrínseca.", true, ""],
    ["Una de las funciones del acto didáctico es facilitar el aprendizaje.", true, ""],
    ["Un docente eficaz plantea preguntas a los alumnos que la mayoría de las veces no saben contestar.", false, "Un docente eficaz plantea preguntas que la mayoría del alumnado puede contestar, con un alto porcentaje de éxito."],
    ["Método es un procedimiento ordenado y sistemático que nos permite estructurar la instrucción para alcanzar el saber.", true, ""],
    ["Para Bandura (1963) la manera más eficiente de aprender se realiza mediante la observación.", true, "Es el aprendizaje observacional o vicario de Bandura."],
    ["Para Gagné, nuevas informaciones e ideas pueden ser aprendidas en la medida que existan conceptos claros e inclusivos en la estructura cognoscitiva del aprendiz.", false, "Esa idea es de Ausubel (aprendizaje significativo y conceptos inclusores), no de Gagné."],
    ["La memoria y el pensamiento son procesos cognitivos básicos.", true, ""],
    ["El condicionamiento clásico es el proceso a través del cual se logra que un comportamiento que antes ocurría tras un evento (estímulo) ocurra siempre ante ese evento (estímulo).", false, "En el condicionamiento clásico un estímulo neutro se asocia a otro que ya provoca una respuesta, hasta que el estímulo neutro la provoca por sí solo."],
    ["Extinción es el proceso que explica la pérdida de patrones de comportamiento que han sido previamente reforzados.", true, ""],
    ["Aprendizaje es el proceso de adquisición de conocimiento, habilidades, valores y actitudes, posibilitado mediante el estudio, la enseñanza o la experiencia.", true, ""],
    ["Sternberg (1984) comprende la inteligencia como un conjunto de procesos y estrategias para combinar esos procesos.", true, ""],
    ["Para las teorías del procesamiento de la información los sujetos son buscadores pasivos y procesadores de la información con los que se relacionan.", false, "Para estas teorías los sujetos son buscadores activos y procesadores de la información."],
    ["Refuerzo es la consecuencia que inmediatamente después de una conducta hace que disminuya que la conducta vuelva a ocurrir.", false, "El refuerzo aumenta la probabilidad de que la conducta vuelva a ocurrir. Lo que la disminuye es el castigo."],
    ["Piaget, Ausubel y Gagné representan teorías cognitivas del aprendizaje.", true, ""]
  ];

  window.SUBJECT_DATA = window.SUBJECT_DATA || {};
  window.SUBJECT_DATA['psicologia'] = {
    id: 'psicologia',
    name: 'Psicología del Desarrollo',
    full: 'Disciplinas en Psicología del Desarrollo',
    icon: '🧠',
    color: '#9333ea',
    questions: VF.map(([q, v, exp], i) => ({
      id: 'pd' + (i + 1),
      type: 'vf',
      section: 'Verdadero o falso',
      tag: 'V/F',
      q,
      options: ['Verdadero', 'Falso'],
      answer: v ? 0 : 1,
      exp
    })),
    summaries: []
  };
})();
