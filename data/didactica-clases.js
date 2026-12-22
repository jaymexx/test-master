// Didáctica General: preguntas y resúmenes a partir de las 4 clases grabadas.
// Se añaden a la asignatura. Cargar después de data/didactica.js.
(() => {
  const S = window.SUBJECT_DATA && window.SUBJECT_DATA['didactica'];
  if (!S) return;

  // ---------------------------------------------------------------- PREGUNTAS
  const EX = '⭐ Clases: lo que marcó la profesora';
  const CL = 'Clases: otros puntos explicados';
  const list = [];
  // La primera opción es la correcta; aquí se reparte su posición para que no salga siempre la A.
  const add = (section, tag, where, q, options, exp) => {
    const n = list.length, answer = n % options.length;
    const opts = options.slice(1);
    opts.splice(answer, 0, options[0]);
    list.push({ id: 'dc' + (n + 1), section, tag, q, options: opts, answer, exp: `${exp} (${where})` });
  };
  const ex = (...a) => add(EX, '⭐ Examen', ...a);      // dice que lo pregunta o que entra
  const im = (...a) => add(EX, '❗ Importante', ...a);  // lo subraya en clase, sin decir que lo pregunte
  const cl = (...a) => add(CL, 'Clase', ...a);

  // --- Tipos de evaluación (2 o 3 preguntas del test, según la profesora)
  ex('Clase 3, min 48', 'Según su función, la evaluación puede ser:',
    ['Diagnóstica, formativa y sumativa.', 'Inicial, continua y final.', 'Interna y externa.', 'Global y parcial.'],
    'La función indica para qué evalúo: diagnosticar, formar o valorar el resultado. Inicial, continua y final es la clasificación según el momento.');
  ex('Clase 4, min 5', 'Según el momento, la evaluación puede ser:',
    ['Inicial, continua y final.', 'Diagnóstica, formativa y sumativa.', 'Explícita e implícita.', 'Criterial y normativa.'],
    'El momento solo habla de tiempo: al principio, durante o al final del proceso. No dice con qué intención se evalúa.');
  ex('Clase 4, min 5-6', '¿Son sinónimos «evaluación inicial» y «evaluación diagnóstica»?',
    ['No: «inicial» indica el momento y «diagnóstica» indica la función.', 'Sí: las dos se hacen siempre el primer día.', 'No: «inicial» es para la ESO y «diagnóstica» para la FP.', 'Sí: las dos indican el momento de la evaluación.'],
    'Suelen ir juntas, pero no son lo mismo. Se puede diagnosticar en cualquier momento, también al corregir un examen al final de un trimestre.');
  ex('Clase 4, min 5', 'Un profesor corrige el examen de final de trimestre para detectar qué no han entendido sus alumnos. Esa evaluación es:',
    ['Diagnóstica, aunque no se haga al principio.', 'Inicial, porque detecta dificultades.', 'Implícita, porque hay un examen.', 'Externa, porque se hace al final.'],
    'La función es diagnosticar, y eso puede hacerse en cualquier momento. No es inicial, porque ocurre al final del trimestre.');
  ex('Clase 4, min 7-8', 'El primer día pasas un test anónimo de ideas previas y después lo corriges en clase explicando el porqué de cada respuesta. Es una evaluación:',
    ['Inicial, diagnóstica y formativa.', 'Final, sumativa y criterial.', 'Inicial, sumativa y externa.', 'Continua, normativa y parcial.'],
    'Inicial por el momento, diagnóstica porque busca las ideas previas y formativa porque da retroalimentación. Una misma evaluación puede ser de varios tipos a la vez.');
  ex('Clase 4, min 5-10', '¿Qué parejas de momento y función son las más habituales?',
    ['Inicial-diagnóstica, continua-formativa y final-sumativa.', 'Inicial-sumativa, continua-diagnóstica y final-formativa.', 'Inicial-formativa, continua-sumativa y final-diagnóstica.', 'Inicial-criterial, continua-normativa y final-externa.'],
    'Son las parejas más frecuentes, pero no son sinónimos: la primera palabra es el momento y la segunda, la función.');
  ex('Clase 3, min 49-50', '¿Qué distingue a la evaluación formativa?',
    ['Da retroalimentación y guía al alumno para que entienda sus errores.', 'Se limita a señalar al alumno qué está bien y qué está mal, sin más detalle.', 'Suma las notas de los productos finales.', 'Compara al alumno con el resto del grupo.'],
    'La clave es la retroalimentación (feedback): el alumno descubre por qué se ha equivocado y cómo mejorar.');
  ex('Clase 3, min 50', 'Al final del curso, el profesor valora los productos entregados y pondera las pruebas para obtener un resultado global. Es una evaluación:',
    ['Sumativa.', 'Diagnóstica.', 'Implícita.', 'Autorreferencial.'],
    'La sumativa se asocia a los productos finales y a la suma o ponderación de las pruebas.');
  ex('Clase 3, min 1:00-1:01', '¿Cuál de estos es un ejemplo de evaluación externa?',
    ['El informe PISA.', 'El examen de unidad que pone el profesor.', 'La autoevaluación del alumno.', 'La observación diaria en el aula.'],
    'La evaluación externa la hacen personas ajenas al proceso y, normalmente, al centro. Los dos ejemplos de clase son PISA y la EBAU (selectividad).');
  ex('Clase 3, min 1:01-1:02', 'Un profesor observa la participación de sus alumnos sin que ellos se den cuenta de que los evalúa. Es una evaluación:',
    ['Implícita.', 'Explícita.', 'Externa.', 'Sumativa.'],
    'Según el nivel de explicitación, es implícita si el alumno no sabe que está siendo evaluado y explícita si lo sabe, como en un examen.');
  ex('Clase 3, min 1:02-1:04', 'Tras una exposición, los grupos de clase se evalúan unos a otros. Es una:',
    ['Coevaluación.', 'Autoevaluación.', 'Heteroevaluación.', 'Evaluación externa.'],
    'La coevaluación se hace entre iguales, es decir, entre personas que están al mismo nivel. La evaluación por pares es un ejemplo.');
  ex('Clase 3, min 1:04', 'Los alumnos rellenan un cuestionario para evaluar a su profesor. Es una:',
    ['Heteroevaluación, porque no están al mismo nivel.', 'Coevaluación, porque participan los alumnos.', 'Autoevaluación, porque es sobre su clase.', 'Evaluación externa, porque la hacen los alumnos.'],
    'Es heteroevaluación en el sentido contrario al habitual. Lo que cuenta es que evaluador y evaluado no están al mismo nivel.');
  ex('Clase 3, min 1:04', 'Los profesores de un mismo departamento se evalúan entre ellos. Es una:',
    ['Coevaluación.', 'Heteroevaluación.', 'Autoevaluación.', 'Evaluación externa.'],
    'Son compañeros al mismo nivel, así que es coevaluación. Si un profesor revisa su propia programación, es autoevaluación.');
  ex('Clase 3, min 1:01-1:02', 'Autoevaluación, coevaluación y heteroevaluación es la clasificación según:',
    ['Los protagonistas.', 'El momento.', 'La función.', 'La extensión.'],
    'Depende de quién evalúa a quién: uno mismo, entre iguales o alguien que está en otro nivel.');
  ex('Clase 3, min 1:00', 'La evaluación interna y la externa se distinguen según:',
    ['Los agentes que evalúan.', 'El momento en que se evalúa.', 'La función que tiene.', 'El criterio de comparación.'],
    'Interna: la hace el profesorado del centro. Externa: la hacen personas ajenas al proceso.');
  ex('Clase 4, min 11-13', 'En la junta de evaluación, un profesor dice: «Este alumno va por encima del resto de su clase». Está usando una evaluación:',
    ['Normativa.', 'Criterial.', 'Autorreferencial.', 'Formativa.'],
    'Normativa es comparar al alumno con su grupo. El nombre viene de la distribución normal (campana de Gauss), no de «normativa legal».');
  ex('Clase 4, min 17-18', 'Un alumno pasó de sacar un 1 a sacar un 4. Sigue suspenso, pero el profesor valora su progreso. Usa una evaluación:',
    ['Autorreferencial.', 'Normativa.', 'Criterial.', 'Externa.'],
    'Se compara al alumno consigo mismo a lo largo del tiempo. Por la criterial seguiría suspenso.');
  ex('Clase 4, min 12', 'Un profesor comprueba si cada alumno alcanza los criterios de evaluación fijados para 2º de ESO. Es una evaluación:',
    ['Criterial.', 'Normativa.', 'Autorreferencial.', 'Implícita.'],
    'Se compara al alumno con unos criterios fijados de antemano. Es la que hay que utilizar obligatoriamente.');
  ex('Clase 4, min 11-12', '¿Por qué la evaluación normativa es heterorreferencial?',
    ['Porque compara al alumno con algo distinto de él mismo: su grupo.', 'Porque la hace una persona ajena al centro y al proceso educativo.', 'Porque compara al alumno consigo mismo en dos momentos.', 'Porque la exige la normativa vigente.'],
    'Heterorreferencial significa que la referencia es otra cosa: unos criterios (criterial) o el grupo (normativa).');

  // --- Técnicas e instrumentos
  ex('Clase 4, min 19 y 24', '¿A qué pregunta responden las técnicas de evaluación?',
    ['¿Cómo se evalúa?', '¿Con qué se evalúa?', '¿Cuándo se evalúa?', '¿Quién evalúa?'],
    'Técnica = cómo. Instrumento = con qué. La profesora puso un asterisco aquí y dijo que esto es lo que pregunta.');
  ex('Clase 4, min 19 y 24', '¿A qué pregunta responden los instrumentos de evaluación?',
    ['¿Con qué se evalúa?', '¿Cómo se evalúa?', '¿Para qué se evalúa?', '¿Quién evalúa?'],
    'Instrumento = con qué evalúo: fichas de observación, rúbricas, portfolios, pruebas objetivas…');
  ex('Clase 4, min 23-24', '¿Cuáles son las dos grandes técnicas de evaluación que presenta la profesora?',
    ['La observación sistemática y el análisis de contenido.', 'La rúbrica y el portfolio.', 'El examen escrito y el examen oral.', 'La autoevaluación del alumno y la coevaluación del grupo.'],
    'Son las dos grandes categorías de «cómo evalúo». La rúbrica y el portfolio son instrumentos; la autoevaluación y la coevaluación son tipos.');
  ex('Clase 4, min 23-24', '¿Cuál de estos es un instrumento de la técnica de observación sistemática?',
    ['La ficha de observación.', 'El portfolio.', 'La prueba objetiva.', 'El trabajo de investigación.'],
    'Son instrumentos de observación las fichas, los cuadernos o diarios de clase del profesor y las rúbricas. Los otros tres pertenecen al análisis de contenido.');
  ex('Clase 4, min 24', 'El portfolio, las pruebas objetivas y las investigaciones del alumno son instrumentos de la técnica de:',
    ['Análisis de contenido.', 'Observación sistemática.', 'Evaluación implícita.', 'Evaluación normativa.'],
    'Se analiza el contenido de lo que produce el alumno.');
  im('Clase 3, min 43-44', '¿Cuál es la diferencia entre evaluar y calificar?',
    ['Calificar es poner una nota; evaluar es un proceso más amplio.', 'Evaluar es poner una nota; calificar es más amplio.', 'Ninguna: son términos equivalentes.', 'Evaluar es propio de la ESO y calificar, de la FP.'],
    'La profesora marcó con asterisco las dos diapositivas sobre evaluar y calificar. La nota es solo una parte.');
  im('Clase 3, min 44', 'Señala la afirmación correcta:',
    ['Toda calificación va precedida de una evaluación, pero no toda evaluación lleva nota.', 'Toda evaluación termina siempre en una calificación, aunque se haga al principio del curso.', 'Se puede calificar sin haber evaluado antes.', 'Los criterios de evaluación y los de calificación son lo mismo.'],
    'Se puede evaluar sin calificar, por ejemplo con un test de ideas previas. Al revés no: para poner nota hay que evaluar.');

  // --- ESO/Bachillerato frente a FP
  ex('Clase 2, min 52', '¿Qué competencias aparecen en el currículo de un título de FP?',
    ['La competencia general y las profesionales, personales y sociales.', 'Las competencias clave y las competencias específicas.', 'Solo las ocho competencias clave.', 'Las competencias específicas de cada módulo.'],
    'En FP no hay competencias clave ni específicas: esas son de ESO y Bachillerato. La profesora dijo que le gusta mucho este tipo de pregunta.');
  ex('Clase 2, min 59', '¿Puede haber competencias clave en una programación de FP?',
    ['No, porque no son un elemento curricular de la FP.', 'Sí, son obligatorias en todos los módulos.', 'Sí, pero solo en Grado Superior.', 'No, porque la FP no trabaja por competencias.'],
    'La FP sí es competencial, pero con otras competencias: la general del título y las PPS (profesionales, personales y sociales).');
  ex('Clase 2, min 59-1:00', '¿Qué elemento curricular se llama igual en ESO, Bachillerato y FP?',
    ['Los criterios de evaluación.', 'Las competencias específicas.', 'Las situaciones de aprendizaje.', 'Los resultados de aprendizaje.'],
    'Es el que la profesora señala como único con el mismo nombre. Cambia a qué se asocian: a competencias específicas en ESO y Bachillerato, y a resultados de aprendizaje en FP.');
  ex('Clase 2, min 1:00', 'En FP, los criterios de evaluación están asociados a:',
    ['Los resultados de aprendizaje.', 'Las competencias específicas.', 'Las competencias clave.', 'Los objetivos de etapa.'],
    'FP: resultados de aprendizaje con sus criterios. ESO y Bachillerato: competencias específicas con sus criterios.');
  im('Clase 2, min 1:00-1:01, y clase 3, min 41', 'Respecto a las situaciones de aprendizaje en una programación de FP:',
    ['No son elemento curricular, aunque sí se pueden plantear retos.', 'Son obligatorias: al menos una por módulo.', 'Son obligatorias solo en FP Básica.', 'No son elemento curricular, y por eso están prohibidos los retos y proyectos.'],
    'Poner el apartado «Situaciones de aprendizaje» en FP es un fallo muy grave, según la profesora. Trabajar con retos, problemas o proyectos sí es aconsejable.');
  im('Clase 2, min 55-57', 'En FP, ¿qué elementos se fijan para el título completo y no para cada módulo?',
    ['La competencia general, las competencias PPS y los objetivos generales.', 'Los contenidos, los resultados de aprendizaje y las orientaciones.', 'Los resultados de aprendizaje y los criterios de evaluación.', 'Los contenidos y las orientaciones pedagógicas.'],
    'Por título: competencia general, competencias PPS y objetivos generales. Por módulo: contenidos, resultados de aprendizaje y criterios de evaluación.');
  im('Clase 2, min 57', 'En FP, ¿qué elementos vienen fijados para cada módulo?',
    ['Resultados de aprendizaje, criterios de evaluación y contenidos.', 'Competencia general y objetivos generales.', 'Competencias clave y descriptores operativos.', 'Objetivos de etapa y saberes básicos.'],
    'La profesora insiste en distinguir qué se reparte por módulo y qué se fija por título.');
  im('Clase 2, min 58, y clase 3, min 31-35', '¿Cómo se sabe qué competencias PPS y objetivos generales corresponden a un módulo de FP?',
    ['Se consultan en las orientaciones pedagógicas del módulo (Real Decreto).', 'Las elige el profesor según su criterio didáctico y las características del grupo.', 'Se incluyen siempre todas las del título.', 'Se consultan en el Real Decreto 217/2022.'],
    'No se eligen libremente: al final de cada módulo se indican las letras que le corresponden. Es uno de los fallos que más detecta en los TFM.');
  im('Clase 2, min 2-8', 'En los currículos de ESO y Bachillerato, ¿qué elemento viene definido por materia?',
    ['Las competencias específicas.', 'Los objetivos de etapa.', 'Las competencias clave.', 'El perfil de salida.'],
    'Por materia: competencias específicas, criterios de evaluación y saberes básicos. Los objetivos de etapa y las competencias clave son de toda la etapa.');
  im('Clase 1, min 41-44', '¿Qué lista contiene solo elementos curriculares de ESO y Bachillerato?',
    ['Objetivos de etapa, competencias clave, competencias específicas y saberes básicos.', 'Competencias clave, resultados de aprendizaje y saberes básicos.', 'Competencia general, competencias PPS y objetivos generales.', 'Objetivos de etapa, resultados de aprendizaje y situaciones de aprendizaje.'],
    'Son seis: objetivos de etapa, competencias clave, competencias específicas, criterios de evaluación, saberes básicos y situaciones de aprendizaje.');
  im('Clase 2, min 48', '¿Cuál es el equivalente en FP a una asignatura de ESO?',
    ['El módulo.', 'El grado.', 'El título.', 'La familia profesional.'],
    'Se estudia un grado de FP, que se divide en módulos. Decir «estudio un módulo» para referirse al grado entero es un error frecuente.');

  // --- Leyes, competencias, sistema educativo
  im('Clase 1, min 12 y 18', '¿Cómo se debe citar una ley en una programación o un TFM?',
    ['Con su nombre: «según la Ley Orgánica 3/2020».', 'Con el boletín: «según el BOE».', 'Con el año: «según la ley de 2020».', 'Con la web: «según EducaGob».'],
    'El BOE es solo el soporte donde se publica. La primera vez se escribe el título completo y después, la forma abreviada.');
  im('Clase 1, min 47', 'Sobre las ocho competencias clave, es correcto que:',
    ['Todas son igual de importantes.', 'La STEM es la más importante.', 'Cada materia trabaja solo una.', 'Las conceptuales van antes que las actitudinales.'],
    'No hay jerarquía: la profesora pidió subrayar esta idea. Cada materia acaba conectada con varias a través de los descriptores.');
  im('Clase 1, min 53-54, y clase 2, min 4', '¿Cuál de estos es un descriptor operativo?',
    ['CCL1', 'CCL', 'STEM', 'CPSAA'],
    'El descriptor lleva sigla y número. La sigla sola es la competencia clave.');
  im('Clase 1, min 33-34', 'Una comunidad autónoma, respecto a las enseñanzas mínimas estatales:',
    ['Puede ampliarlas y concretarlas, pero no eliminarlas.', 'Puede eliminar las que no considere necesarias.', 'Debe copiarlas sin añadir nada.', 'Puede sustituirlas por otras propias.'],
    'Si el Real Decreto fija seis competencias específicas, la comunidad puede añadir más, pero no quitar ninguna de las seis.');
  im('Clase 1, min 22-25', 'Un alumno termina la FP Básica y deja de estudiar. ¿Cuenta como abandono escolar?',
    ['No, porque ha terminado la secundaria obligatoria por otra vía.', 'Sí, porque no ha cursado 4º de ESO.', 'Sí, porque la FP Básica es postobligatoria.', 'No, porque la FP Básica equivale a Bachillerato.'],
    'La secundaria obligatoria se puede terminar por la ESO o por la FP Básica, que es una medida de atención a la diversidad.');
  im('Clase 1, min 26, y clase 2, min 42-43', 'Para dar clase en un ciclo de FP de Grado Superior:',
    ['Se necesita este máster, aunque sea educación superior.', 'No se necesita el máster, por ser educación superior.', 'Se necesita un doctorado.', 'Solo se necesita experiencia laboral.'],
    'La profesora lanzó esta pregunta en clase. La respuesta: lo exige la ley para cualquier nivel de FP.');

  // --- Transversales y diversidad
  im('Clase 4, min 49-51', 'Un proyecto une Tecnología e Historia para estudiar la arquitectura griega. Es un ejemplo de:',
    ['Interdisciplinariedad.', 'Elemento transversal.', 'Módulo transversal.', 'Diversificación curricular.'],
    'Interdisciplinariedad es unir materias. Los elementos transversales son temas que atraviesan todas las materias, como la igualdad de género. La profesora pidió no confundirlos.');
  im('Clase 4, min 51-54', 'En la ESO, ¿cuál de estos elementos se FOMENTA de manera transversal, en lugar de trabajarse obligatoriamente en todas las materias?',
    ['La formación estética.', 'La comprensión lectora.', 'La igualdad de género.', 'La creatividad.'],
    'Se fomentan: educación para la salud, formación estética, sostenibilidad y respeto mutuo. Se trabajan en todas las materias: comprensión lectora, igualdad de género, creatividad, etc.');
  im('Clase 4, min 51 y 57', 'En FP, en lugar de elementos transversales como los de la ESO, hay:',
    ['Módulos transversales, como el itinerario para la empleabilidad.', 'Asignaturas optativas de valores, como la educación ciudadana.', 'Situaciones de aprendizaje transversales.', 'Competencias clave transversales.'],
    'Son módulos presentes en muchas titulaciones: itinerario personal para la empleabilidad (antiguo FOL), digitalización, sostenibilidad o inglés profesional.');
  im('Clase 4, min 1:09-1:10', '¿Cómo se organiza la FP Básica?',
    ['En ámbitos y módulos.', 'Solo en asignaturas.', 'Solo en ámbitos.', 'En materias y optativas.'],
    'Tiene tres ámbitos (comunicación y ciencias sociales, ciencias aplicadas y profesional) y cada uno se divide en módulos. La profesora le puso un asterisco.');
  im('Clase 4, min 1:12', 'Según lo explicado en clase, al terminar la FP Básica el alumno obtiene:',
    ['Un título profesional básico.', 'Un título de Bachillerato.', 'Un título de Técnico Superior.', 'Un certificado de asistencia, sin título.'],
    'Fue su último asterisco: insistió en que no se llama «Graduado en ESO», sino título profesional básico, equivalente a terminar la secundaria. Ojo: la LOE actual sí contempla además el Graduado en ESO; mira el aviso en el resumen.');
  im('Clase 4, min 1:08-1:09', 'Al terminar un programa de diversificación curricular, el alumno obtiene:',
    ['El título de Graduado en ESO.', 'Un título profesional básico.', 'Un certificado sin validez académica.', 'El título de Bachillerato.'],
    'Titula como cualquier otro alumno de la ESO. En su expediente consta que lo hizo a través de diversificación.');

  // --- Otros puntos explicados
  cl('Clase 1, min 19-20', '¿Qué hizo la LOMLOE con las leyes anteriores?',
    ['Modificó la LOE y derogó la LOMCE.', 'Derogó la LOE y modificó la LOMCE.', 'Derogó las dos y empezó desde cero.', 'Modificó la LOGSE y derogó la LOE.'],
    'La LOMLOE (3/2020) no es una ley nueva desde cero: actualiza la LOE de 2006 y deroga la LOMCE de 2013.');
  cl('Clase 1, min 30-31', '¿Qué indica la palabra «Real» en un Real Decreto?',
    ['Que es una norma de ámbito estatal.', 'Que es una norma autonómica.', 'Que lo ha redactado el Rey.', 'Que tiene rango de ley orgánica.'],
    'Un Real Decreto es estatal. Las normas autonómicas son decretos u órdenes, sin la palabra «Real».');
  cl('Clase 1, min 34-36', 'Para programar una materia de ESO, ¿qué documento se usa como base?',
    ['El autonómico, y el estatal para lo que falte.', 'El estatal, y el autonómico es opcional.', 'Solo el libro de texto del centro.', 'Solo la ley orgánica.'],
    'La educación está transferida a las comunidades. Si en el documento autonómico falta un elemento obligatorio, se busca en el estatal.');
  cl('Clase 2, min 49-51', 'Para programar un módulo de FP, ¿qué documento suele ser el más completo y sirve de base?',
    ['El Real Decreto estatal del título.', 'El decreto autonómico de la ESO.', 'El Real Decreto 243/2022.', 'La Ley Orgánica 3/2020.'],
    'Es lo contrario que en la ESO. En FP, el documento autonómico a menudo no existe o solo amplía contenidos u horas.');
  cl('Clase 2, min 41-42', '¿Dónde está el plan de estudios de un título de FP?',
    ['En un Real Decreto propio de ese título.', 'En un único Real Decreto para toda la FP.', 'En el Real Decreto 217/2022.', 'En la LOMLOE.'],
    'Cada título tiene su Real Decreto y se busca en la web TodoFP. En la ESO, en cambio, un solo Real Decreto (217/2022) recoge todas las materias.');
  cl('Clase 1, min 54-55', 'Los descriptores de entrada («input») de Bachillerato son:',
    ['Los de salida de la ESO.', 'Los de salida de Primaria.', 'Los que elige el profesor.', 'Los de la FP Básica.'],
    'Cada etapa parte de lo que el alumno trae de la anterior: Primaria, después ESO y después Bachillerato.');
  cl('Clase 1, min 57-59', '¿Quién decide qué descriptores operativos se asocian a cada competencia específica?',
    ['La normativa: ya vienen indicados.', 'El profesor de la materia.', 'El departamento de orientación.', 'El consejo escolar.'],
    'Aparecen al final del enunciado de cada competencia específica. No se eligen.');
  cl('Clase 1, min 44-46', '¿Quién selecciona los objetivos de etapa más relacionados con una materia?',
    ['El profesor o el departamento, al hacer la programación.', 'La norma, que los publica separados por materia.', 'La norma, que los separa por curso.', 'La familia y el alumno.'],
    'Hay una lista para toda la ESO y otra para todo el Bachillerato. Al programar se eligen los más vinculados con la materia.');
  cl('Clase 2, min 28 y 34', '¿Cuántas situaciones de aprendizaje debe tener una programación de ESO?',
    ['Al menos una; la ley no fija un máximo.', 'Exactamente una por trimestre.', 'Exactamente una por unidad.', 'Ninguna; son opcionales.'],
    'Al ser un elemento curricular, debe aparecer al menos una vez. Lo demás lo decide el docente.');
  cl('Clase 2, min 31-32', 'Una buena situación de aprendizaje:',
    ['Está contextualizada y termina en un producto final.', 'Es abstracta y no necesita producto final.', 'Consiste en memorizar los saberes básicos.', 'Se evalúa obligatoriamente con una rúbrica.'],
    'El alumno aplica lo aprendido en un contexto cercano y crea un producto (maqueta, exposición, debate…). La ley no obliga a evaluarla con rúbrica.');
  cl('Clase 3, min 26-28', 'En una programación dividida en unidades, las competencias específicas:',
    ['Se reparten entre las distintas unidades.', 'Deben aparecer todas en cada unidad.', 'Solo aparecen en la última unidad.', 'Se pueden omitir si falta tiempo.'],
    'En la asignatura completa tiene que estar todo. En las unidades se reparte.');
  cl('Clase 3, min 26', '¿Cuántas unidades debe tener una programación?',
    ['Las que se decidan con criterio didáctico.', 'Doce, según el Real Decreto 217/2022.', 'Tres, una por trimestre.', 'Una por cada competencia clave.'],
    'Ni el número de unidades ni la propia división en unidades son obligatorios. Es la forma tradicional.');
  cl('Clase 3, min 10-12', 'Si surge un imprevisto durante el curso, la programación:',
    ['Se puede modificar o completar con un anexo.', 'No se puede tocar una vez entregada al centro.', 'Queda anulada hasta el curso siguiente.', 'Solo la puede cambiar el Ministerio.'],
    'Es un documento flexible. Los cambios se acuerdan con el departamento y el centro.');
  cl('Clase 4, min 29-34', '¿Por qué recomienda la profesora rúbricas con cuatro niveles en vez de tres?',
    ['Porque con tres se tiende a elegir el del medio.', 'Porque la ley exige un mínimo de cuatro niveles.', 'Porque así se corrige más deprisa.', 'Porque cada nivel corresponde a un trimestre.'],
    'Un número par obliga a decidirse y matiza mejor los casos intermedios.');
  cl('Clase 4, min 20-22', 'Además de la materia y los objetivos, al elegir instrumentos de evaluación hay que tener en cuenta:',
    ['El número de alumnos y el tiempo para diseñar y corregir.', 'La opinión de las familias y del consejo escolar.', 'Las notas del curso anterior.', 'El orden alfabético de la clase.'],
    'Una prueba muy larga de corregir acaba restando objetividad al profesor.');
  cl('Clase 4, min 44-45', '¿Puede una clase expositiva ser metodología activa?',
    ['Sí, si activa intelectualmente al alumno.', 'No, nunca: si el profesor explica, siempre es pasiva.', 'Sí, siempre que el alumno copie los apuntes completos.', 'Solo en Bachillerato.'],
    'Lo activo no es solo moverse o fabricar algo: también cuenta la escucha activa y la participación.');
  cl('Clase 4, min 45-46', 'Un aprendizaje significativo es aquel que:',
    ['Tiene sentido para el alumno y parte de lo que sabe.', 'Se memoriza para el examen y se repasa cada semana.', 'Se repite hasta automatizarlo.', 'No necesita conocimientos anteriores.'],
    'Es la idea del constructivismo: el alumno construye sobre lo que ya sabe y es protagonista de su aprendizaje.');
  cl('Clase 4, min 1:03', 'A un alumno de 3º de ESO se le evalúa con contenidos de 1º. Es una adaptación curricular:',
    ['Significativa.', 'No significativa.', 'De acceso a Bachillerato.', 'Transversal.'],
    'Es significativa porque cambia elementos prescriptivos del currículo, como los contenidos o los criterios.');
  cl('Clase 4, min 1:04', 'A un alumno con dislexia se le da más tiempo y un examen tipo test con los mismos contenidos. Es una adaptación:',
    ['No significativa.', 'Significativa.', 'Diversificación curricular.', 'Autorreferencial.'],
    'Cambia la forma de la prueba, pero no lo que se le exige.');
  cl('Clase 4, min 1:06-1:08', 'Para programar el ámbito científico-tecnológico de diversificación se usa:',
    ['El currículo autonómico de diversificación.', 'El Real Decreto 217/2022, materia por materia.', 'El Real Decreto de un título de FP.', 'El currículo de Primaria.'],
    'Las materias se agrupan en ámbitos, así que hace falta su propio currículo.');
  cl('Clase 4, min 1:05-1:09', '¿Quién propone que un alumno pase a diversificación o a FP Básica?',
    ['El departamento de orientación del centro.', 'El profesor de cada materia por su cuenta.', 'El Ministerio de Educación.', 'Los compañeros de clase.'],
    'Se le ofrece al alumno y a su familia cuando otras medidas, como las adaptaciones curriculares, no han sido suficientes.');
  cl('Clase 4, min 1:10-1:11', 'En FP Básica, los módulos Ciencias Aplicadas I y II pertenecen al ámbito:',
    ['De ciencias aplicadas.', 'Profesional.', 'De comunicación y ciencias sociales.', 'Lingüístico y social.'],
    'El ámbito de comunicación y ciencias sociales tiene Comunicación y Sociedad I y II. El profesional tiene los módulos propios del oficio.');

  S.questions = S.questions.concat(list);

  // ---------------------------------------------------------------- RESÚMENES
  const E = '<span class="star">EXAMEN</span>';
  const I = '<span class="star">IMPORTANTE</span>';
  const min = t => ` <span class="muted small">(${t})</span>`;
  const table = (head, rows) => `<div class="table-wrap fit"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const qa = (q, a) => `<details class="qa exam"><summary><span>${q}</span></summary><div class="ans">${a}</div></details>`;

  S.summaries = [
    {
      title: '⭐ Qué ha dicho la profesora sobre el examen',
      html:
        '<p class="note">Sacado de las 4 clases grabadas, con el minuto por si quieres escucharlo. <strong>EXAMEN</strong>: dice que entra o que le gusta preguntarlo. <strong>IMPORTANTE</strong>: lo subraya en clase, pero no dice que lo vaya a preguntar.</p>' +
        '<h3>Cómo es el examen</h3><ul>' +
        `<li><strong>20 preguntas tipo test</strong>, en enero.${min('clase 4, min 1')}</li>` +
        `<li>Entran las <strong>cuatro presentaciones</strong> de Blackboard: ESO y Bachillerato, FP, unidad 2 y unidad 3.${min('clase 4, min 1')}</li>` +
        `<li>Entra <strong>tanto ESO y Bachillerato como FP</strong>, aunque tu práctica sea solo de una.${min('clase 1, min 9; clase 2, min 38')}</li>` +
        `<li>La autoevaluación de Blackboard tiene 20 preguntas y muestra <strong>cómo suele preguntar</strong>, pero no suele repetir las mismas en el examen.${min('clase 4, min 1-2')}</li>` +
        `<li>Dijo que subiría las <strong>respuestas de la autoevaluación</strong> hacia el 12 o 13 de diciembre. Búscalas en Blackboard.${min('clase 4, min 4')}</li>` +
        `<li>Si añade alguna diapositiva suelta en clase, no es para el examen: estudia los apuntes colgados.${min('clase 1, min 4')}</li></ul>` +
        '<h3>Lo que dice que pregunta</h3><ul>' +
        `<li>${E}<strong>Tipos de evaluación: de 2 a 3 preguntas del test.</strong> Quiere que sepas clasificarlos (función, momento, agentes…) y pide memorizar el esquema.${min('clase 3, min 48')}</li>` +
        `<li>${E}<strong>Técnicas e instrumentos:</strong> cómo evalúo y con qué evalúo.${min('clase 4, min 24')}</li>` +
        `<li>${E}<strong>Diferenciar los elementos curriculares de ESO y Bachillerato de los de FP.</strong> Lo repite en tres clases y aconseja estudiarlos en dos columnas.${min('clase 2, min 49 y 52; clase 3, min 30 y 42')}</li>` +
        `<li>${E}<strong>En FP no hay competencias clave ni específicas.</strong> «Me gusta mucho este tipo de pregunta».${min('clase 2, min 52')}</li></ul>` +
        '<h3>Lo que marca con asterisco o subraya</h3><ul>' +
        `<li>${I}Evaluar no es lo mismo que calificar.${min('clase 3, min 43-44')}</li>` +
        `<li>${I}Inicial no es sinónimo de diagnóstica: una es momento y la otra, función.${min('clase 4, min 5')}</li>` +
        `<li>${I}«Situación de aprendizaje» no es un elemento curricular de FP.${min('clase 3, min 41')}</li>` +
        `<li>${I}Qué se fija por etapa, por materia, por título y por módulo.${min('clase 2, min 55-57 y 1:02')}</li>` +
        `<li>${I}Las competencias PPS de un módulo están en sus orientaciones pedagógicas.${min('clase 3, min 34')}</li>` +
        `<li>${I}Las competencias clave no tienen jerarquía.${min('clase 1, min 47')}</li>` +
        `<li>${I}No se dice «según el BOE»: se cita la norma.${min('clase 1, min 12')}</li>` +
        `<li>${I}Los elementos transversales no son interdisciplinariedad.${min('clase 4, min 49-50')}</li>` +
        `<li>${I}La FP Básica se organiza en ámbitos y módulos, y da un título profesional básico.${min('clase 4, min 1:09 y 1:12')}</li></ul>` +
        '<h3>Si tienes poco tiempo</h3><ol><li>Tipos de evaluación.</li><li>Tabla ESO y Bachillerato frente a FP.</li><li>Técnicas e instrumentos.</li><li>FP Básica y diversificación.</li></ol>' +
        '<p class="muted small">El orden de esta última lista es una recomendación hecha a partir de sus comentarios; no lo dijo ella.</p>'
    },
    {
      title: '⭐ Tipos de evaluación (2-3 preguntas del test)',
      html:
        '<p class="note">Pregúntate siempre: <strong>¿según qué criterio se clasifica?</strong> Muchas opciones falsas mezclan dos criterios.</p>' +
        table(['Según…', 'Tipos', 'Cómo reconocerlo'], [
          ['<strong>Función</strong> (para qué)', 'Diagnóstica, formativa, sumativa', 'Conocer · dar retroalimentación · valorar el producto final'],
          ['<strong>Momento</strong> (cuándo)', 'Inicial, continua, final', 'Al principio · durante · al final. Solo indica tiempo'],
          ['<strong>Extensión</strong>', 'Global, parcial', 'Toda la materia · una parte (unidad o trimestre)'],
          ['<strong>Agentes</strong>', 'Interna, externa', 'El profesorado del centro · personas ajenas (PISA, EBAU)'],
          ['<strong>Protagonistas</strong> (quién a quién)', 'Autoevaluación, coevaluación, heteroevaluación', 'A uno mismo · entre iguales · a alguien de otro nivel'],
          ['<strong>Explicitación</strong>', 'Explícita, implícita', 'El alumno lo sabe · no lo sabe'],
          ['<strong>Comparación</strong> (con qué)', 'Heterorreferencial (criterial y normativa), autorreferencial', 'Con criterios · con el grupo · consigo mismo']
        ]) +
        '<h3>Trampas típicas</h3><ul>' +
        '<li><strong>Inicial y diagnóstica no son sinónimos.</strong> Se puede diagnosticar al final de un trimestre.</li>' +
        '<li><strong>Normativa</strong> no viene de «ley», sino de distribución normal: comparar con el grupo.</li>' +
        '<li>El alumnado evalúa al profesor: <strong>heteroevaluación</strong>, porque no están al mismo nivel.</li>' +
        '<li>Los profesores se evalúan entre ellos: <strong>coevaluación</strong>.</li>' +
        '<li>Una evaluación puede ser <strong>de varios tipos a la vez</strong>.</li></ul>' +
        '<h3>Parejas habituales</h3><p>Inicial + diagnóstica · Continua + formativa · Final + sumativa.</p>' +
        '<h3>Ponte a prueba</h3>' +
        qa('Test anónimo el primer día, corregido en clase con explicaciones', 'Inicial (momento), diagnóstica (busca ideas previas) y formativa (da retroalimentación).') +
        qa('«Va por debajo de la clase, pero ha pasado de un 1 a un 4»', 'La primera parte es normativa (lo compara con el grupo). La segunda es autorreferencial (lo compara consigo mismo).') +
        qa('La EBAU', 'Externa, porque la preparan personas ajenas al centro. También es explícita: el alumno sabe que lo evalúan.')
    },
    {
      title: '⭐ ESO y Bachillerato frente a FP',
      html:
        '<p class="note">La profesora aconseja estudiarlo así, en dos columnas, y sabérselo de memoria.</p>' +
        table(['', 'ESO y Bachillerato', 'FP'], [
          ['<strong>Se divide en</strong>', 'Asignaturas o materias', 'Módulos'],
          ['<strong>Competencias</strong>', 'Clave y específicas', 'General del título y PPS (profesionales, personales y sociales)'],
          ['<strong>Objetivos</strong>', 'De etapa', 'Generales del título'],
          ['<strong>Contenidos</strong>', 'Saberes básicos', 'Contenidos del módulo'],
          ['<strong>Criterios de evaluación asociados a</strong>', 'Competencias específicas', 'Resultados de aprendizaje'],
          ['<strong>Situaciones de aprendizaje</strong>', 'Sí, al menos una', 'No es elemento curricular (sí se pueden hacer retos o proyectos)'],
          ['<strong>Normativa</strong>', 'RD 217/2022 (ESO) y RD 243/2022 (Bachillerato)', 'Un Real Decreto por título'],
          ['<strong>Documento base</strong>', 'El autonómico', 'El estatal'],
          ['<strong>Dónde buscar</strong>', 'EducaGob', 'TodoFP'],
          ['<strong>Se programa en</strong>', 'Unidades didácticas (UD)', 'Unidades de trabajo (UT)']
        ]) +
        `<p>${E}El único elemento que se llama igual en los dos lados es <strong>criterios de evaluación</strong>.</p>` +
        '<h3>Qué se fija para todo y qué por materia o módulo</h3>' +
        table(['', 'General', 'Concreto'], [
          ['<strong>ESO y Bachillerato</strong>', 'Por etapa: objetivos de etapa y competencias clave', 'Por materia: competencias específicas, criterios de evaluación y saberes básicos'],
          ['<strong>FP</strong>', 'Por título: competencia general, competencias PPS y objetivos generales', 'Por módulo: resultados de aprendizaje, criterios de evaluación y contenidos']
        ]) +
        `<p>${I}Las competencias PPS y los objetivos generales que tocan en cada módulo <strong>no los elige el profesor</strong>: están en las <strong>orientaciones pedagógicas</strong>, al final del módulo.</p>`
    },
    {
      title: '⭐ Evaluar, calificar, técnicas e instrumentos',
      html:
        `<p>${I}<strong>Calificar</strong> es poner una nota. <strong>Evaluar</strong> es más amplio: detectar dificultades, planificar, regular el proceso y dar retroalimentación.</p>` +
        '<p class="note">Toda calificación necesita una evaluación previa, pero no toda evaluación lleva nota.</p>' +
        `<h3>${E}Tipo, técnica e instrumento</h3><ul>` +
        '<li><strong>Tipo:</strong> la idea. Ejemplo: evaluación diagnóstica.</li>' +
        '<li><strong>Técnica:</strong> <strong>cómo</strong> evalúo. Ejemplo: observación sistemática.</li>' +
        '<li><strong>Instrumento:</strong> <strong>con qué</strong> evalúo. Ejemplo: ficha de observación.</li></ul>' +
        table(['Técnica (cómo)', 'Instrumentos (con qué)'], [
          ['<strong>Observación sistemática</strong>', 'Fichas de observación, cuadernos o diarios de clase del profesor, rúbricas'],
          ['<strong>Análisis de contenido</strong>', 'Conjunto de actividades, portfolio, pruebas objetivas, investigaciones']
        ]) +
        '<p class="note"><strong>Rúbrica:</strong> en la clase 3 la llamó «técnica» de pasada, pero en la clase 4, cuando explica la tabla, la coloca entre los <strong>instrumentos</strong>. Quédate con instrumento.</p>' +
        '<p>Algunos libros consideran técnicas las pruebas escritas y la investigación. La profesora avisó de que <strong>no lo va a preguntar así</strong>.' + min('clase 4, min 25') + '</p>' +
        '<h3>Cómo elegirlos</h3><ul><li>Según la materia, los objetivos, las competencias y los criterios.</li><li>Según el <strong>número de alumnos</strong> y el <strong>tiempo</strong> para diseñar y corregir.</li></ul>' +
        '<h3>Rúbricas</h3><p>Mejor <strong>cuatro niveles que tres</strong>: con un número impar se tiende a elegir el del medio. Cada nivel debe quedar bien definido por escrito.</p>'
    },
    {
      title: 'Leyes y currículo (clases 1 y 2)',
      html:
        '<h3>De lo general a lo concreto</h3><ol>' +
        '<li><strong>Ley orgánica</strong> (LOMLOE, 3/2020): ordena todo el sistema. Necesita mayoría absoluta porque regula un derecho fundamental.</li>' +
        '<li><strong>Reales Decretos</strong> (estatales): enseñanzas mínimas. 217/2022 para la ESO y 243/2022 para Bachillerato.</li>' +
        '<li><strong>Decretos u órdenes autonómicas:</strong> amplían y concretan. Nunca quitan mínimos.</li>' +
        '<li><strong>Centro, departamento y profesor:</strong> deciden cómo se enseña.</li></ol>' +
        '<ul><li>La LOMLOE <strong>modifica la LOE</strong> (2006) y <strong>deroga la LOMCE</strong> (2013).</li>' +
        `<li>${I}Se cita la norma («según el Real Decreto 217/2022»), nunca «según el BOE».</li>` +
        '<li><strong>Currículo</strong> = plan de estudios.</li>' +
        '<li>En Galicia, las competencias específicas se llaman <strong>objetivos</strong>.</li></ul>' +
        '<h3>Qué es obligatorio</h3><p>Primaria y secundaria obligatoria, que se puede terminar por la <strong>ESO</strong> o por la <strong>FP Básica</strong>. Bachillerato y FP de Grado Medio son secundaria, pero <strong>no obligatoria</strong>. La FP de Grado Superior es educación superior y, aun así, para dar clase en ella <strong>hace falta este máster</strong>.</p>' +
        '<h3>Los 6 elementos de ESO y Bachillerato</h3><ol><li>Objetivos de etapa</li><li>Competencias clave (8)</li><li>Competencias específicas</li><li>Criterios de evaluación</li><li>Saberes básicos</li><li>Situaciones de aprendizaje</li></ol>' +
        `<ul><li>${I}Las competencias clave <strong>no tienen jerarquía</strong> e integran saber, saber hacer y valorar.</li>` +
        `<li>${I}<strong>CCL</strong> es la competencia clave. <strong>CCL1</strong>, con número, es el <strong>descriptor operativo</strong>.</li>` +
        '<li>Los descriptores de cada competencia específica vienen dados por la norma.</li></ul>'
    },
    {
      title: 'Programación y situaciones de aprendizaje (clases 2 y 3)',
      html:
        '<ul><li>La <strong>programación</strong> abarca una asignatura o módulo durante todo el curso. La <strong>unidad</strong> es una parte.</li>' +
        '<li><strong>No hay una única forma de programar</strong>, y la ley no fija cuántas unidades debe haber ni obliga a dividir en unidades.</li>' +
        '<li>En la programación completa debe estar <strong>todo</strong> el currículo. En cada unidad, solo la parte que le toca.</li>' +
        '<li>Es <strong>flexible</strong>: los imprevistos se resuelven con acuerdos y anexos.</li>' +
        '<li>Al final del curso se <strong>evalúa la propia programación</strong>.</li></ul>' +
        '<h3>Situación de aprendizaje</h3><p>Circunstancia en la que se coloca al alumno para que <strong>aplique lo aprendido</strong>.</p><ul>' +
        '<li>Contextualizada, cercana y útil para el alumno.</li><li>Con un <strong>producto final</strong> (maqueta, exposición, debate…).</li>' +
        '<li>Obligatoria en ESO y Bachillerato: <strong>al menos una</strong>, sin máximo.</li>' +
        `<li>${I}No es un elemento curricular en FP.</li></ul>`
    },
    {
      title: 'Metodología y elementos transversales (clase 4)',
      html:
        '<ul><li><strong>Pasiva:</strong> el profesor explica y el alumno copia.</li><li><strong>Activa:</strong> el alumno participa o produce. Una clase expositiva puede ser activa si hace pensar.</li>' +
        '<li><strong>Constructivismo:</strong> se parte de las ideas previas. <strong>Aprendizaje significativo:</strong> tiene sentido para el alumno.</li>' +
        '<li>Se concreta en aprendizaje cooperativo, basado en retos, basado en problemas…</li></ul>' +
        `<p>${I}<strong>Transversal:</strong> tema que atraviesa todas las materias. <strong>Interdisciplinar:</strong> proyecto que une varias materias.</p>` +
        table(['Etapa', 'Qué dice', 'Ejemplos'], [
          ['<strong>ESO: se trabaja</strong> en todas las materias', 'Obligatorio', 'Comprensión lectora, expresión oral y escrita, comunicación audiovisual, competencia digital, emprendimiento, igualdad de género, creatividad'],
          ['<strong>ESO: se fomenta</strong>', 'De manera transversal', 'Educación para la salud, formación estética, sostenibilidad, respeto mutuo'],
          ['<strong>Bachillerato: se favorece y promueve</strong>', 'Más autonomía', 'Aprender por sí mismo, trabajo en equipo, perspectiva de género'],
          ['<strong>FP</strong>', 'Módulos transversales', 'Itinerario para la empleabilidad (antiguo FOL), digitalización, sostenibilidad, inglés profesional']
        ])
    },
    {
      title: '⭐ Diversidad: adaptaciones, diversificación y FP Básica (clase 4)',
      html:
        '<h3>Los 4 grupos</h3><p>Necesidades educativas especiales · dificultades específicas de aprendizaje · altas capacidades · incorporación tardía.</p>' +
        '<h3>Adaptaciones curriculares</h3><ul><li><strong>Significativa:</strong> cambia <strong>qué</strong> se exige. Ejemplo: contenidos de 1º a un alumno de 3º.</li><li><strong>No significativa:</strong> cambia <strong>la forma</strong>. Ejemplo: más tiempo o examen tipo test.</li></ul>' +
        '<h3>Diversificación frente a FP Básica</h3>' +
        table(['', 'Diversificación', 'FP Básica'], [
          ['<strong>Cuándo</strong>', '3º y 4º de ESO', 'Desde 3º (excepcionalmente, desde 2º)'],
          ['<strong>Organización</strong>', 'Ámbitos: lingüístico y social, y científico-tecnológico', 'Ámbitos <strong>y módulos</strong>: comunicación y ciencias sociales, ciencias aplicadas, y profesional'],
          ['<strong>Título</strong>', 'Graduado en ESO', 'Título profesional básico'],
          ['<strong>Quién lo propone</strong>', 'Orientación, con el alumno y la familia', 'Orientación, con el alumno y la familia'],
          ['<strong>¿Abandono escolar?</strong>', 'No', 'No: termina la secundaria por otra vía']
        ]) +
        '<p>Desde la FP Básica se puede seguir en Grado Medio y también en Bachillerato.</p>' +
        '<p class="note"><strong>Ojo con el título de la FP Básica.</strong> La profesora insiste en que el alumno <strong>no</strong> obtiene el Graduado en ESO, sino un título profesional básico. Sin embargo, el artículo 30 de la LOE, tras la LOMLOE, dice que superar un ciclo de grado básico <strong>sí</strong> conduce al Graduado en ESO, además del título de Técnico Básico. Para el test, guíate por sus apuntes y, si puedes, pregúntaselo antes del examen.</p>'
    }
  ].concat(S.summaries);
})();
