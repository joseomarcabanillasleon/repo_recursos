/* Guía para maestros: hoja del sábado, fases, reloj de la sesión y microcambios.
   Los datos de cada sábado vienen de ../trimestre.js (pasaje y preguntas de cada lección). */
(() => {
  "use strict";
  const T = window.TRIMESTRE, W = (window.SEMANAS || []).filter((w) => w.leccion);
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MESES_L = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const larga = (iso) => { const [, m, d] = iso.split("-").map(Number); return `Sábado ${d} de ${MESES_L[m - 1]}`; };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } }
  };

  /* Tema (compartido con el resto del sitio) */
  const t = store.get("theme");
  if (t) document.documentElement.dataset.theme = t;
  $(".theme-toggle").addEventListener("click", () => {
    const d = document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const n = d ? "light" : "dark";
    document.documentElement.dataset.theme = n; store.set("theme", n);
  });

  /* Las siete fases de la hora */
  const FASES = [
    { n: "Umbral", min: 5, quien: "Portero y chico de bienvenida", que: "Saludo personal a cada uno en la puerta. Quien llega alterado se queda junto al portero hasta calmarse, sin que sea castigo." },
    { n: "Círculo y preparación", min: 5, quien: "Narrador", que: "Charla breve sobre su semana, una oración con palabras pidiendo la presencia de Dios y el versículo para memorizar de la lección." },
    { n: "Historia misionera y ofrenda", min: 10, quien: "Narrador", que: "Relato corto, con pocas palabras y gestos, una o dos preguntas de asombro y la ofrenda para las misiones." },
    { n: "Historia de la lección", min: 15, quien: "Narrador", que: "Contar la historia de la lección, abrir las preguntas «me pregunto…» con silencio entre respuestas y, al final, resumir en una o dos frases lo que enseña el texto." },
    { n: "Tiempo de respuesta", min: 12, quien: "Cada chico elige", que: "Leer el pasaje, recontar, escribir, dibujar, una manualidad, una dinámica LIBI o el juego de detectives como reto." },
    { n: "Fiesta", min: 8, quien: "Tres chicos sirven por turno", que: "Comida sencilla preparada el viernes (con alergias confirmadas por las familias), oración de gracias y conversación. Es para todos. Cada uno recoge lo suyo." },
    { n: "Despedida y bendición", min: 5, quien: "Narrador y portero", que: "Gracias y una bendición para cada chico. El aula queda como la encontramos." }
  ];
  $("#fases").innerHTML = FASES.map((f, i) => `
    <li class="fase">
      <span class="fase__num" aria-hidden="true">${i + 1}</span>
      <div>
        <h3>${esc(f.n)} <span class="fase__min">${f.min} min</span></h3>
        <p class="fase__quien">${esc(f.quien)}</p>
        <p>${esc(f.que)}</p>
      </div>
    </li>`).join("");

  /* Hoja del sábado */
  const hoy = new Date(); const pad = (n) => String(n).padStart(2, "0");
  const hoyISO = `${hoy.getFullYear()}-${pad(hoy.getMonth() + 1)}-${pad(hoy.getDate())}`;
  const actual = W.find((w) => w.fecha >= hoyISO) || W[W.length - 1];
  const sel = $("#semana-sel");
  sel.innerHTML = W.map((w) => `<option value="${w.semana}"${w === actual ? " selected" : ""}>${esc(larga(w.fecha))} · Lección ${w.leccion.numero}</option>`).join("");

  function hoja(w) {
    if (!w) { $("#hoja-cuerpo").innerHTML = `<p class="muted">No hay sábados cargados en este trimestre.</p>`; return; }
    const L = w.leccion, M = w.mision, preg = L.preguntas || [];
    const plan = FASES.map((f) => {
      let extra = "";
      if (f.n.startsWith("Historia misionera")) extra = `${esc(M.pais)} · «${esc(M.titulo)}» · ofrenda`;
      if (f.n === "Historia de la lección") extra = `«${esc(L.titulo)}»${L.pasaje ? ` · ${esc(L.pasaje)}` : ""} · resumen final`;
      if (f.n === "Círculo y preparación") extra = "Oración y versículo para memorizar";
      if (f.n === "Tiempo de respuesta" && L.juego) extra = `Reto opcional: «${esc(L.juegoTitulo)}»`;
      return `<tr><td>${esc(f.n)}</td><td class="num">${f.min}′</td><td>${extra || `<span class="muted">${esc(f.quien)}</span>`}</td><td class="notas" aria-label="Notas"></td></tr>`;
    }).join("");
    $("#hoja-cuerpo").innerHTML = `
      <p class="today__date">${esc(larga(w.fecha))} · Semana ${w.semana} de ${(window.SEMANAS || []).length}${w === actual ? " · este sábado" : ""}</p>
      <div class="hoja__grid">
        <div class="today__item today__item--mision">
          <div>
            <span class="kind">Misionero · ${esc(M.pais)}</span>
            <h3>${esc(M.titulo)}</h3>
            <p>Contarla en el círculo, sin pantalla, y preguntar: «Me pregunto qué parte de esta historia te gusta más».</p>
          </div>
        </div>
        <div class="today__item today__item--leccion">
          <div>
            <span class="kind">Lección ${L.numero}${L.pasaje ? ` · ${esc(L.pasaje)}` : ""}</span>
            <h3>${esc(L.titulo)}</h3>
            ${preg.length ? `<p class="hoja__sub">Preguntas de asombro</p><ol class="hoja__preg">${preg.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>` : ""}
          </div>
        </div>
      </div>
      <table class="plan">
        <caption class="sr-only">Plan de la hora</caption>
        <thead><tr><th scope="col">Fase</th><th scope="col">Min</th><th scope="col">Este sábado</th><th scope="col" class="notas">Notas</th></tr></thead>
        <tbody>${plan}</tbody>
      </table>
      <p class="hoja__pie muted">${esc(T ? `${T.titulo} · ${T.periodo}` : "")} · Guía para maestros · recursosadventistas.es</p>`;
  }
  const porSemana = (n) => W.find((w) => String(w.semana) === String(n));
  hoja(actual);
  sel.addEventListener("change", () => hoja(porSemana(sel.value)));
  $("#imprimir").addEventListener("click", () => window.print());

  /* Reloj de la sesión: cuenta atrás por fases, calculada con la hora real */
  const R = { i: 0, restante: FASES[0].min * 60 * 1000, fin: 0, timer: 0, lock: null };
  const fmt = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; };
  async function pantallaEncendida(on) {
    try {
      if (on && "wakeLock" in navigator) R.lock = await navigator.wakeLock.request("screen");
      else if (!on && R.lock) { await R.lock.release(); R.lock = null; }
    } catch { /* no disponible */ }
  }
  function pintar() {
    const f = FASES[R.i], total = f.min * 60 * 1000;
    const ms = R.timer ? R.fin - Date.now() : R.restante;
    $("#reloj-fase").textContent = `${R.i + 1}. ${f.n}`;
    $("#reloj-tiempo").textContent = fmt(ms);
    $("#reloj-barra").style.width = `${Math.min(100, Math.max(0, (1 - ms / total) * 100))}%`;
    $("#reloj-sig").textContent = FASES[R.i + 1] ? `Después: ${FASES[R.i + 1].n}` : "Última fase";
    $("#reloj-play").textContent = R.timer ? "⏸ Pausa" : (R.restante < total ? "▶ Seguir" : "▶ Empezar");
    $("#reloj").classList.toggle("is-tarde", ms <= 0);
  }
  function tic() {
    if (R.fin - Date.now() <= 0) {
      try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch { /* sin vibración */ }
      if (FASES[R.i + 1]) { R.i++; R.fin = Date.now() + FASES[R.i].min * 60 * 1000; }
      else { parar(); R.restante = 0; }
    }
    pintar();
  }
  function parar() { clearInterval(R.timer); R.timer = 0; pantallaEncendida(false); }
  $("#reloj-play").addEventListener("click", () => {
    if (R.timer) { R.restante = R.fin - Date.now(); parar(); }
    else { if (R.restante <= 0) return; R.fin = Date.now() + R.restante; R.timer = setInterval(tic, 500); pantallaEncendida(true); }
    pintar();
  });
  $("#reloj-next").addEventListener("click", () => {
    if (!FASES[R.i + 1]) return;
    R.i++; R.restante = FASES[R.i].min * 60 * 1000;
    if (R.timer) R.fin = Date.now() + R.restante;
    pintar();
  });
  $("#reloj-reset").addEventListener("click", () => { parar(); R.i = 0; R.restante = FASES[0].min * 60 * 1000; pintar(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && R.timer) pantallaEncendida(true); });
  pintar();

  /* Microcambios: casillas que se guardan solo en este navegador */
  const MICRO = [
    ["Llegar antes", "Estar en el aula 15 minutos antes y revisar con qué actitud llegamos."],
    ["Ordenar el espacio", "Quitar lo que distrae. ¿Qué quitaríamos y qué cambiaríamos?"],
    ["Materiales en su sitio", "Cada material siempre en el mismo lugar, de buena calidad y en cantidad justa."],
    ["El círculo", "Pensar dónde se sienta cada chico para que todos escuchen y el grupo se calme."],
    ["Escuchar", "Revisar si terminamos sus frases o corregimos lo que dicen."],
    ["Buscar el silencio", "Esperar después de cada respuesta antes de volver a hablar."],
    ["Puntualidad", "Medir cada fase con el reloj y empezar y acabar a la hora."],
    ["La música", "Una canción fija para empezar y otra para despedirse."]
  ];
  const KEY = "maestros.microcambios";
  let hechos; try { hechos = JSON.parse(store.get(KEY)) || []; } catch { hechos = []; }
  $("#micro").innerHTML = MICRO.map(([n, d], i) => `
    <li><label><input type="checkbox" data-i="${i}"${hechos.includes(i) ? " checked" : ""}>
      <span><strong>Semana ${i + 1} · ${esc(n)}</strong><small>${esc(d)}</small></span></label></li>`).join("");
  $("#micro").addEventListener("change", (e) => {
    const i = Number(e.target.dataset.i); if (Number.isNaN(i)) return;
    hechos = e.target.checked ? [...new Set([...hechos, i])] : hechos.filter((x) => x !== i);
    store.set(KEY, JSON.stringify(hechos));
  });
})();
