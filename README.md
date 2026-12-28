# Test Máster Profesorado

App web sencilla para practicar los exámenes tipo test del Máster de Formación del Profesorado.

- Filtra por asignatura y por tema, y elige cuántas preguntas quieres (10, 20, 30 o todas).
- Las preguntas (y las opciones) salen en orden aleatorio cada vez.
- Al responder aparece la explicación.
- Guarda tu progreso en el dispositivo y te deja repasar solo las que has fallado.
- Sección de resumen en varias asignaturas, con buscador. En Didáctica General incluye lo que la profesora dijo del examen.
- En Psicología, sección «Caso práctico»: método, casos probables (inventados) y respuestas cortas.
- Pensada para el móvil y la tablet. No necesita instalar nada.

## Publicarla en GitHub Pages

1. Entra en <https://github.com/new> y crea un repositorio público, por ejemplo `test-master`.
2. En el repositorio, pulsa **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta:
   `index.html`, `styles.css`, `app.js`, `.nojekyll` y la carpeta `data`. Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En *Build and deployment*, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. Al minuto tendrás la web en `https://<tu-usuario>.github.io/test-master/`.

En el móvil, abre esa dirección y usa **Añadir a pantalla de inicio** para tenerla como una app.

## Añadir una asignatura nueva

Cada asignatura es un archivo en `data/` con este formato:

```js
window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA['mi-asignatura'] = {
  "id": "mi-asignatura",
  "name": "Nombre de la asignatura",
  "icon": "📗",
  "color": "#2563eb",
  "questions": [
    {
      "id": "ma1",                      // único en toda la app
      "section": "Tema 1. ...",         // sirve para filtrar por tema
      "tag": "",                        // etiqueta opcional
      "q": "Texto de la pregunta",
      "options": ["Opción A", "Opción B", "Opción C", "Opción D"],
      "answer": 0,                      // posición de la correcta, empezando en 0; [1, 3] si hay varias correctas
      "exp": "Explicación que aparece al responder",
      "img": "img/carpeta/foto.jpg"     // opcional: imagen que acompaña a la pregunta
      // "type": "vf"                    // opcional: verdadero/falso (opciones sin barajar)
    }
  ],
  "summaries": [
    { "title": "Título del apartado", "html": "<p>Texto del resumen</p>" }
  ]
};
```

Después añade su `<script src="data/mi-asignatura.js"></script>` en `index.html`, junto a los demás.
