(() => {
  'use strict';

  // Orden en que aparecen las asignaturas en la portada.
  const ORDER = ['didactica', 'organizacion', 'sociologia', 'psicologia', 'tecnologias', 'didtec'];
  const DATA = window.SUBJECT_DATA || {};
  const SUBJECTS = ORDER.filter(id => DATA[id]).concat(Object.keys(DATA).filter(id => !ORDER.includes(id))).map(id => DATA[id]);

  const app = document.getElementById('app');
  const topTitle = document.getElementById('topTitle');
  const topRight = document.getElementById('topRight');
  const backBtn = document.getElementById('backBtn');

  // ---------- Progreso guardado en el dispositivo ----------
  const STORE_KEY = 'testmaster.progress.v1';
  const PREFS_KEY = 'testmaster.prefs.v1';
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const progress = load(STORE_KEY, {});   // { [qid]: { c: aciertos, w: fallos, last: 1|0 } }
  const prefs = load(PREFS_KEY, {});      // { [subjectId]: { sections:[], count, onlyWrong, shuffleOpts } }
  const saveProgress = () => localStorage.setItem(STORE_KEY, JSON.stringify(progress));
  const savePrefs = () => localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));

  function record(qid, ok) {
    const p = progress[qid] || { c: 0, w: 0, last: null };
    ok ? p.c++ : p.w++;
    p.last = ok ? 1 : 0;
    progress[qid] = p;
    saveProgress();
  }
  function statsFor(s) {
    let mastered = 0, pending = 0, seen = 0;
    for (const q of s.questions) {
      const p = progress[q.id];
      if (!p) continue;
      seen++;
      if (p.last === 1) mastered++; else pending++;
    }
    return { total: s.questions.length, seen, mastered, pending };
  }

  // ---------- Utilidades ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const LETTERS = 'ABCDEFGH';
  // Opciones tipo «Todas/Ninguna de las respuestas…» se dejan al final para que tengan sentido.
  const isMeta = t => /^(todas|ninguna) (las|de las) (respuestas|opciones|anteriores)/i.test(t) || /^(todas|ninguna) (las )?(anteriores)/i.test(t);

  function setTop(title, { back = null, right = '', color = null } = {}) {
    topTitle.textContent = title;
    topRight.textContent = right;
    backBtn.hidden = !back;
    backBtn.onclick = back;
    const c = color || '#4f46e5';
    document.documentElement.style.setProperty('--accent', c);
    document.querySelector('meta[name=theme-color]').setAttribute('content', c);
  }
  function bottomBar(html) {
    let bar = document.querySelector('.bottom-bar');
    if (!html) { bar && bar.remove(); return null; }
    if (!bar) { bar = document.createElement('div'); bar.className = 'bottom-bar'; document.body.appendChild(bar); }
    bar.innerHTML = `<div class="inner">${html}</div>`;
    return bar;
  }
  const go = hash => { location.hash = hash; };

  // ---------- Estado del test en curso ----------
  let quiz = null; // { subjectId, items:[{q, order:[idx...]}], i, answers:[{chosen, ok}] }

  // ---------- Pantallas ----------
  function renderHome() {
    setTop('Test Máster Profesorado');
    bottomBar(null);
    const cards = SUBJECTS.map(s => {
      const st = statsFor(s);
      const pct = Math.round(st.mastered / st.total * 100);
      return `<button class="subject" style="--c:${s.color}" data-id="${s.id}">
        <span class="ico">${s.icon}</span>
        <span style="flex:1;min-width:0">
          <div class="name">${esc(s.name)}</div>
          <div class="meta">${st.total} preguntas · ${pct}% dominado${s.summaries.length ? ` · con ${(s.summaryTab || 'Resumen').toLowerCase()}` : ''}</div>
          <div class="bar"><i style="width:${pct}%"></i></div>
        </span>
        <span class="chev">›</span>
      </button>`;
    }).join('');
    app.innerHTML = `<div class="stack">
      <p class="muted small" style="margin:0 0 4px">Elige una asignatura para practicar. Las preguntas salen en orden aleatorio cada vez y tu progreso se guarda en este dispositivo.</p>
      ${cards}
    </div>`;
    app.querySelectorAll('.subject').forEach(b => b.onclick = () => go(`#/s/${b.dataset.id}`));
  }

  function sectionsOf(s) {
    const map = new Map();
    for (const q of s.questions) map.set(q.section, (map.get(q.section) || 0) + 1);
    // Primero lo que no es un tema (p. ej. «Examen modelo»), luego Tema 1, 2… y al final las mezclas.
    const rank = n => /^Tema/i.test(n) ? 1 : /mezcla/i.test(n) ? 2 : 0;
    return [...map.entries()].sort((a, b) => rank(a[0]) - rank(b[0]) ||
      (rank(a[0]) === 1 ? a[0].localeCompare(b[0], 'es', { numeric: true }) : 0));
  }

  function renderSubject(s, tab) {
    setTop(s.name, { back: () => go('#/'), color: s.color });
    if (tab === 'resumen' && s.summaries.length) return renderSummary(s);

    const st = statsFor(s);
    const secs = sectionsOf(s);
    const pr = prefs[s.id] = Object.assign({ sections: secs.map(x => x[0]), count: 20, onlyWrong: false, shuffleOpts: true }, prefs[s.id]);
    pr.sections = pr.sections.filter(x => secs.some(y => y[0] === x));
    // Los temas añadidos después de la última visita aparecen ya activados.
    const known = pr.known || secs.map(x => x[0]).filter(x => !/Clases:|quién lo diría/.test(x));
    secs.forEach(([name]) => { if (!known.includes(name) && !pr.sections.includes(name)) pr.sections.push(name); });
    pr.known = secs.map(x => x[0]);
    if (!pr.sections.length) pr.sections = secs.map(x => x[0]);

    const tabs = s.summaries.length ? `<div class="tabs"><button class="on">Test</button><button data-tab="resumen">${s.summaryTab || 'Resumen'}</button></div>` : '';
    const counts = [10, 20, 30, 0];

    app.innerHTML = `<div class="stack">
      ${tabs}
      <div class="card stats">
        <div><b>${st.total}</b><span>preguntas</span></div>
        <div><b style="color:var(--ok)">${st.mastered}</b><span>acertadas</span></div>
        <div><b style="color:var(--bad)">${st.pending}</b><span>por repasar</span></div>
      </div>
      ${secs.length > 1 ? `<div class="card">
        <div class="label">Temas <button id="allSecs">${pr.sections.length === secs.length ? 'Quitar todos' : 'Todos'}</button></div>
        <div class="chips" id="secs">${secs.map(([name, n]) =>
          `<button class="chip ${pr.sections.includes(name) ? 'on' : ''}" data-sec="${esc(name)}">${esc(name)} <small>${n}</small></button>`).join('')}</div>
      </div>` : ''}
      <div class="card">
        <div class="label">Número de preguntas</div>
        <div class="chips" id="counts">${counts.map(c =>
          `<button class="chip ${pr.count === c ? 'on' : ''}" data-c="${c}">${c || 'Todas'}</button>`).join('')}</div>
      </div>
      <div class="card">
        <label class="switch"><span>Solo las que he fallado <small class="muted">(${st.pending})</small></span><input type="checkbox" id="onlyWrong" ${pr.onlyWrong ? 'checked' : ''}></label>
        <label class="switch" ${s.questions.every(q => q.type === 'vf') ? 'hidden' : ''}><span>Mezclar también las opciones</span><input type="checkbox" id="shuffleOpts" ${pr.shuffleOpts ? 'checked' : ''}></label>
      </div>
      ${st.seen ? `<button class="btn secondary" id="reset" style="font-size:15px;padding:12px">Borrar mi progreso en esta asignatura</button>` : ''}
    </div>`;

    const pool = () => s.questions.filter(q => pr.sections.includes(q.section) && (!pr.onlyWrong || (progress[q.id] && progress[q.id].last === 0)));
    const refreshStart = () => {
      const n = pool().length;
      const take = pr.count ? Math.min(pr.count, n) : n;
      const bar = bottomBar(`<button class="btn" id="start" ${n ? '' : 'disabled'}>${n ? `Empezar test · ${take} preguntas` : 'No hay preguntas con estos filtros'}</button>`);
      bar.querySelector('#start').onclick = () => startQuiz(s, shuffle(pool()).slice(0, take));
    };
    refreshStart();

    const tabBtn = app.querySelector('[data-tab]');
    if (tabBtn) tabBtn.onclick = () => go(`#/s/${s.id}/resumen`);
    app.querySelectorAll('#secs .chip').forEach(b => b.onclick = () => {
      const name = b.dataset.sec;
      pr.sections = pr.sections.includes(name) ? pr.sections.filter(x => x !== name) : pr.sections.concat(name);
      b.classList.toggle('on');
      app.querySelector('#allSecs').textContent = pr.sections.length === secs.length ? 'Quitar todos' : 'Todos';
      savePrefs(); refreshStart();
    });
    const all = app.querySelector('#allSecs');
    if (all) all.onclick = () => {
      pr.sections = pr.sections.length === secs.length ? [] : secs.map(x => x[0]);
      savePrefs(); renderSubject(s);
    };
    app.querySelectorAll('#counts .chip').forEach(b => b.onclick = () => {
      pr.count = +b.dataset.c;
      app.querySelectorAll('#counts .chip').forEach(x => x.classList.toggle('on', x === b));
      savePrefs(); refreshStart();
    });
    app.querySelector('#onlyWrong').onchange = e => { pr.onlyWrong = e.target.checked; savePrefs(); refreshStart(); };
    app.querySelector('#shuffleOpts').onchange = e => { pr.shuffleOpts = e.target.checked; savePrefs(); };
    const reset = app.querySelector('#reset');
    if (reset) reset.onclick = () => {
      if (!confirm(`¿Borrar el progreso guardado de ${s.name}?`)) return;
      s.questions.forEach(q => delete progress[q.id]);
      saveProgress(); renderSubject(s);
    };
  }

  function renderSummary(s) {
    bottomBar(null);
    app.innerHTML = `<div class="stack summary">
      <div class="tabs"><button data-tab="test">Test</button><button class="on">${s.summaryTab || 'Resumen'}</button></div>
      <input class="search" id="q" type="search" placeholder="Buscar…" autocomplete="off">
      <div id="secs">${s.summaries.map((x, i) => `<details ${i === 0 && s.summaries.length < 3 ? 'open' : ''}>
        <summary>${esc(x.title)}</summary><div class="body">${x.html}</div></details>`).join('')}</div>
      <p class="muted small" id="noRes" hidden>No hay coincidencias.</p>
    </div>`;
    app.querySelector('[data-tab]').onclick = () => go(`#/s/${s.id}`);
    const originals = s.summaries.map(x => x.html);
    const details = [...app.querySelectorAll('#secs > details')];
    app.querySelector('#q').oninput = e => {
      const term = e.target.value.trim();
      let any = false;
      details.forEach((d, i) => {
        const body = d.querySelector('.body');
        body.innerHTML = originals[i];
        if (!term) { d.hidden = false; return; }
        const hit = highlight(body, term);
        d.hidden = !hit && !s.summaries[i].title.toLowerCase().includes(term.toLowerCase());
        if (hit) {
          d.open = true;
          body.querySelectorAll('details').forEach(x => { if (x.querySelector('mark')) x.open = true; });
        }
        any = any || !d.hidden;
      });
      app.querySelector('#noRes').hidden = !term || any;
    };
  }
  function norm(t) { return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function highlight(root, term) {
    const nt = norm(term);
    let found = false;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      const idx = norm(n.nodeValue).indexOf(nt);
      if (idx < 0) continue;
      found = true;
      const mid = n.splitText(idx);
      mid.splitText(term.length);
      const m = document.createElement('mark');
      m.textContent = mid.nodeValue;
      mid.replaceWith(m);
    }
    return found;
  }

  function startQuiz(s, qs) {
    const pr = prefs[s.id];
    quiz = {
      subjectId: s.id,
      items: qs.map(q => {
        let order = q.options.map((_, i) => i);
        if (pr.shuffleOpts && q.type !== 'vf') {
          const normal = order.filter(i => !isMeta(q.options[i]));
          const meta = order.filter(i => isMeta(q.options[i]));
          order = shuffle(normal).concat(meta);
        }
        return { q, order };
      }),
      i: 0,
      answers: []
    };
    if (location.hash === '#/quiz') renderQuiz(); else go('#/quiz');
  }

  function renderQuiz() {
    const s = DATA[quiz.subjectId];
    const n = quiz.items.length;
    if (quiz.i >= n) return renderResults();
    const { q, order } = quiz.items[quiz.i];
    const ans = quiz.answers[quiz.i];
    const correctCount = quiz.answers.filter(a => a && a.ok).length;
    const multi = Array.isArray(q.answer);
    const isRight = oi => multi ? q.answer.includes(oi) : oi === q.answer;

    setTop(s.name, {
      back: () => { if (quiz.answers.length === 0 || confirm('¿Salir del test? Se perderá el test en curso.')) { quiz = null; go(`#/s/${s.id}`); } },
      right: `✓ ${correctCount}/${quiz.answers.length}`,
      color: s.color
    });

    app.innerHTML = `
      <div class="progress"><i style="width:${(quiz.i / n) * 100}%"></i></div>
      <div class="qhead"><span>Pregunta ${quiz.i + 1} de ${n}</span>${q.tag ? `<span class="tag">${esc(q.tag)}</span>` : `<span class="tag">${esc(q.section)}</span>`}</div>
      <div class="question">${esc(q.q)}</div>
      ${multi ? '<div class="multi-hint">Varias respuestas correctas: marca todas y pulsa «Comprobar».</div>' : ''}
      ${q.img ? `<a class="qimg" href="${esc(q.img)}" target="_blank" rel="noopener"><img src="${esc(q.img)}" alt="Imagen de la pregunta" loading="lazy"></a>` : ''}
      <div class="options${q.type === 'vf' ? ' vf' : ''}">${order.map((oi, k) =>
        `<button class="opt" data-oi="${oi}"><span class="l">${q.type === 'vf' ? q.options[oi][0] : LETTERS[k]}</span><span>${esc(q.options[oi])}</span></button>`).join('')}</div>
      <div id="exp"></div>`;
    window.scrollTo(0, 0);

    const buttons = [...app.querySelectorAll('.opt')];
    const showAnswer = (chosen) => {
      const picked = [].concat(chosen);
      const ok = isCorrect(q, chosen);
      buttons.forEach(b => {
        const oi = +b.dataset.oi;
        b.disabled = true;
        b.classList.remove('sel');
        if (isRight(oi)) b.classList.add('correct');
        else if (picked.includes(oi)) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      app.querySelector('#exp').innerHTML = `<div class="card explain ${ok ? 'good' : 'bad'}">
        <div class="verdict">${ok ? '¡Correcto!' : 'Incorrecto'}</div>
        ${ok ? '' : `<div style="margin-bottom:6px"><b>Respuesta correcta:</b> ${esc(answerText(q))}</div>`}
        ${q.exp ? `<div>${esc(q.exp)}</div>` : ''}</div>`;
      const last = quiz.i === n - 1;
      const bar = bottomBar(`<button class="btn" id="next">${last ? 'Ver resultado' : 'Siguiente'}</button>`);
      bar.querySelector('#next').onclick = next;
      topRight.textContent = `✓ ${quiz.answers.filter(a => a && a.ok).length}/${quiz.answers.length}`;
      if (!ok) setTimeout(() => app.querySelector('#exp')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    };

    if (ans) { showAnswer(ans.chosen); return; }
    const commit = (chosen) => {
      const ok = isCorrect(q, chosen);
      quiz.answers[quiz.i] = { chosen, ok };
      record(q.id, ok);
      showAnswer(chosen);
    };
    if (multi) {
      const bar = bottomBar(`<button class="btn" id="check" disabled>Comprobar</button>`);
      const check = bar.querySelector('#check');
      buttons.forEach(b => b.onclick = () => {
        b.classList.toggle('sel');
        check.disabled = !app.querySelector('.opt.sel');
      });
      check.onclick = () => commit(buttons.filter(b => b.classList.contains('sel')).map(b => +b.dataset.oi));
      return;
    }
    bottomBar(null);
    buttons.forEach(b => b.onclick = () => commit(+b.dataset.oi));
  }
  function isCorrect(q, chosen) {
    if (!Array.isArray(q.answer)) return chosen === q.answer;
    const c = [].concat(chosen);
    return c.length === q.answer.length && q.answer.every(a => c.includes(a));
  }
  function answerText(q) { return [].concat(q.answer).map(i => q.options[i]).join(' · '); }
  function next() { quiz.i++; renderQuiz(); }

  function renderResults() {
    const s = DATA[quiz.subjectId];
    const n = quiz.items.length;
    const ok = quiz.answers.filter(a => a.ok).length;
    const pct = Math.round(ok / n * 100);
    const grade = (ok / n * 10).toFixed(1).replace('.', ',');
    const msg = pct >= 90 ? '¡Excelente! 🎉' : pct >= 70 ? '¡Muy bien! 💪' : pct >= 50 ? 'Aprobado, sigue así 👍' : 'A repasar un poco más 📚';
    const wrong = quiz.items.map((it, k) => ({ ...it, a: quiz.answers[k] })).filter(x => !x.a.ok);

    setTop(s.name, { back: () => { quiz = null; go(`#/s/${s.id}`); }, color: s.color });
    app.innerHTML = `<div class="stack">
      <div class="card score">
        <div class="big" style="color:${pct >= 50 ? 'var(--ok)' : 'var(--bad)'}">${grade}</div>
        <div class="sub">${ok} de ${n} correctas (${pct}%)</div>
        <div style="margin-top:10px;font-weight:600">${msg}</div>
      </div>
      ${wrong.length ? `<h3>Preguntas falladas (${wrong.length})</h3>` + wrong.map(x => `
        <div class="card review-item">
          <div class="q">${esc(x.q.q)}</div>
          <div class="yours">✗ Tu respuesta: ${esc([].concat(x.a.chosen).map(i => x.q.options[i]).join(' · '))}</div>
          <div class="a">✓ ${esc(answerText(x.q))}</div>
          ${x.q.exp ? `<div class="muted small">${esc(x.q.exp)}</div>` : ''}
        </div>`).join('') : ''}
    </div>`;
    window.scrollTo(0, 0);
    const bar = bottomBar(`${wrong.length ? `<button class="btn secondary" id="retry">Repetir falladas</button>` : ''}<button class="btn" id="again">Nuevo test</button>`);
    const retry = bar.querySelector('#retry');
    if (retry) retry.onclick = () => startQuiz(s, shuffle(wrong.map(x => x.q)));
    bar.querySelector('#again').onclick = () => { quiz = null; go(`#/s/${s.id}`); };
  }

  // ---------- Teclado (tablet con teclado / ordenador) ----------
  document.addEventListener('keydown', e => {
    if (!location.hash.startsWith('#/quiz') || !quiz) return;
    const n = parseInt(e.key, 10);
    const opts = [...app.querySelectorAll('.opt:not(:disabled)')];
    const letter = LETTERS.indexOf(e.key.toUpperCase());
    const vf = opts.find(o => app.querySelector('.options.vf') && o.querySelector('.l').textContent === e.key.toUpperCase());
    if (vf) vf.click();
    else if (opts.length && (n >= 1 && n <= opts.length)) opts[n - 1].click();
    else if (opts.length && letter >= 0 && letter < opts.length && e.key.length === 1) opts[letter].click();
    else if (e.key === 'Enter' && document.getElementById('check') && !document.getElementById('check').disabled) document.getElementById('check').click();
    else if ((e.key === 'Enter' || e.key === 'ArrowRight') && document.getElementById('next')) document.getElementById('next').click();
  });

  // ---------- Rutas ----------
  function route() {
    const h = location.hash || '#/';
    let m;
    if (h.startsWith('#/quiz')) {
      if (quiz) return renderQuiz();
      return go('#/');
    }
    if (quiz && !h.startsWith('#/quiz')) quiz = null;
    if ((m = h.match(/^#\/s\/([\w-]+)(?:\/(resumen))?/)) && DATA[m[1]]) return renderSubject(DATA[m[1]], m[2]);
    renderHome();
  }
  window.addEventListener('hashchange', route);
  route();
})();
