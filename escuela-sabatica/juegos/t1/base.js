/* Motor de las sesiones: portada → repaso animado → actividad corta → cierre.
   Cada sesión define window.SESION antes de cargar este archivo. */
(function () {
  const S = window.SESION, $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.documentElement.style.setProperty('--c1', S.c1); document.documentElement.style.setProperty('--c2', S.c2);
  document.title = `${S.titulo} · ${S.tipo} · Menores A`;
  let ac; const tone = (f = 660, d = .12, type = 'triangle', v = .1) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .05); } catch (e) {} };
  const snd = { ok: () => [660, 880, 1100].forEach((f, i) => setTimeout(() => tone(f, .16), i * 80)), no: () => tone(180, .25, 'sawtooth', .07), tick: () => tone(520, .07), fin: () => [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => tone(f, .25), i * 110)) };
  function confeti(n = 110) { const c = $('#conf'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight; const P = [...Array(n)].map(() => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4, v: 3 + Math.random() * 5, s: 6 + Math.random() * 8, a: Math.random() * 6, c: ['#ffd45e', '#ff9f1c', '#7c8cff', '#3ddc84', '#ff6b9d', '#8fd3ff', '#fff'][Math.floor(Math.random() * 7)] })); let f = 0; (function d() { x.clearRect(0, 0, c.width, c.height); P.forEach(p => { p.y += p.v; p.x += Math.sin((f + p.a * 20) / 14) * 2; x.save(); x.translate(p.x, p.y); x.rotate(p.a + f / 12); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); x.restore(); }); if (++f < 170) requestAnimationFrame(d); else x.clearRect(0, 0, c.width, c.height); })(); }
  const palabras = (t, d0 = .15) => t.split(' ').map((w, i) => `<span class="w" style="animation-delay:${(d0 + i * .07).toFixed(2)}s">${w}</span>`).join(' ');
  const E = Object.assign({ corto: 'Repaso', plan: 'Repaso animado', empezar: 'Empezar el repaso', volver: 'Volver al repaso', otra: 'Ver el repaso otra vez', preg: '¿Lo recuerdas?' }, S.etq || {});
  $('#app').innerHTML = `
  <header class="bar"><div class="crumb"><a href="../../">Escuela Sabática</a><i>/</i>Menores A</div>
    <div class="t">${esc(S.tipo)} · ${esc(S.titulo)}</div>
    <div class="pasos"><button data-go="repaso">1 · ${E.corto}</button><button data-go="act">2 · Actividad</button></div>
    <button class="ib" id="fs" title="Pantalla completa" aria-label="Pantalla completa">⛶</button></header>
  <main>
    <section class="scr port" id="port"><div class="ico">${S.icono}</div><div class="kick">${esc(S.tipo)} · ${esc(S.fecha)}</div><h1>${esc(S.titulo)}</h1><p>${esc(S.sub)}</p>
      <div class="plan"><span>1 · ${E.plan}</span><span>2 · ${esc(S.actividad.nombre)}</span></div>
      <div class="row"><button class="btn" data-go="repaso">▶ ${E.empezar}</button><button class="btn sec" data-go="act">Ir a la actividad</button></div>
      <div class="credito">${esc(S.credito || '')}</div></section>
    <section class="scr" id="repaso"><div id="slides"></div><div class="nav"><button class="btn sec" id="prev">←</button><div class="dots" id="dots"></div><button class="btn" id="next">Siguiente →</button></div></section>
    <section class="scr" id="act"><div class="acth"><h2>${esc(S.actividad.nombre)}</h2><div class="sc" id="sc"></div><button class="btn sec" id="rein" title="Empezar la actividad de nuevo" style="font-size:clamp(13px,1.5vw,18px)">↻</button></div><div class="actnav"><button class="btn sec" data-go="repaso">← ${E.volver}</button><button class="btn sec" data-go="fin">Terminar e ir al cierre →</button></div><div class="actb" id="actb"></div></section>
    <section class="scr fin" id="fin"><div class="kick">Para llevar a casa</div><div class="v">«${esc(S.cierre.texto)}»</div><div class="r">${esc(S.cierre.ref)}</div><div class="q">💬 ${esc(S.cierre.pregunta)}</div>
      <div class="row" style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center"><button class="btn sec" data-go="repaso">↻ ${E.otra}</button><a class="btn" href="../../">Volver a Escuela Sabática</a></div></section>
  </main><canvas id="conf"></canvas>`;
  let i = 0; const V = window.VERSOS || {};
  function pinta() {
    const s = S.repaso[i];
    $('#slides').innerHTML = `<div class="slide on ${s.img ? '' : 'plain'}">${s.img ? `<div class="bg ${i % 2 ? 'k2' : ''}" style="background-image:url(${s.img})"></div>` : ''}<div class="sh"></div>
      <div class="tx"><div class="kick">${esc(s.kick || '')}</div><h2>${palabras(s.titulo)}</h2>${s.antes || ''}<p>${palabras(s.texto, .5)}</p>${s.ref ? (V[s.ref] ? `<button class="ref tap" id="ref">📖 ${esc(s.ref)}</button>` : `<span class="ref">${esc(s.ref)}</span>`) : ''}${s.extra || ''}
      ${s.pregunta ? `<br><button class="ask" id="ask"><span class="q">🙋🏽 <b>${E.preg}</b> ${esc(s.pregunta)}</span><span class="ans"> → ${esc(s.respuesta)}</span></button>` : ''}</div></div>`;
    $('#dots').innerHTML = S.repaso.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
    $('#next').textContent = i === S.repaso.length - 1 ? 'A la actividad →' : 'Siguiente →'; $('#prev').style.visibility = i ? 'visible' : 'hidden';
    const a = $('#ask'); if (a) a.onclick = () => { a.classList.add('open'); snd.ok(); };
    const r = $('#ref'); if (r) r.onclick = () => verso(s.ref, V[s.ref]);
    document.querySelectorAll('.cards4 button').forEach(b => { const sm = b.querySelector('small'), k = sm ? sm.textContent.trim() : '', tit = [...b.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim(), bk = b.dataset.back || V[k] || V[tit]; if (bk) b.classList.add('gira');
      b.onclick = () => { snd.tick(); if (!bk) return b.classList.add('open'); if (!b.dataset.f) b.dataset.f = b.innerHTML; const v = !b.classList.contains('vuelta'); b.classList.add('open'); b.classList.toggle('vuelta', v); b.style.opacity = 1; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = 'giro .45s ease'; b.innerHTML = v ? `<span class="bk">${esc(bk.length > 150 ? bk.slice(0, 150).replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '…' : bk)}<small>${esc(b.dataset.back ? tit : V[k] ? k : tit)}</small></span>` : b.dataset.f; }; });
    document.querySelectorAll('.slide .chips span').forEach(c => c.onclick = () => { c.classList.toggle('on'); snd.tick(); });
  }
  function verso(ref, txt) { snd.ok(); const d = document.createElement('div'); d.className = 'vs'; d.innerHTML = `<div class="vsb"><b>📖 ${esc(ref)}</b><p>${esc(txt)}</p><small>Reina-Valera 1909</small><button class="btn sec">Cerrar</button></div>`; d.onclick = e => { if (e.target === d || e.target.tagName === 'BUTTON') d.remove(); }; $('#slides').appendChild(d);
  }
  const api = { snd, confeti, esc, puntos: t => { $('#sc').textContent = t; }, fin: () => { snd.fin(); confeti(); setTimeout(() => go('fin'), 1600); } };
  function go(k) {
    document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === k));
    document.querySelectorAll('.pasos button').forEach(b => b.classList.toggle('on', b.dataset.go === k));
    if (k === 'repaso') { i = 0; pinta(); } if (k === 'act') { $('#sc').textContent = ''; S.actividad.montar($('#actb'), api); } if (k === 'fin') confeti(70);
    snd.tick(); try { history.replaceState(null, '', '#' + k); } catch (e) {}
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
  $('#next').onclick = () => { if (i < S.repaso.length - 1) { i++; pinta(); snd.tick(); } else go('act'); };
  $('#prev').onclick = () => { if (i > 0) { i--; pinta(); snd.tick(); } };
  $('#rein').onclick = () => go('act');
  $('#fs').onclick = () => { const d = document.documentElement; (document.fullscreenElement ? document.exitFullscreen() : (d.requestFullscreen || d.webkitRequestFullscreen || (() => {})).call(d)); };
  addEventListener('keydown', e => { if (!$('#repaso').classList.contains('on')) return; if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); $('#next').click(); } if (e.key === 'ArrowLeft') $('#prev').click(); });
  go(['repaso', 'act', 'fin'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'port');
})();
