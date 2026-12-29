"use strict";
const raiz = document.documentElement;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lim = (v, a, b) => Math.min(b, Math.max(a, v));
const faixa = (v, a, b) => lim((v - a) / (b - a), 0, 1);
const suave = t => t * t * (3 - 2 * t);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };

/* gravura de certificado: cada número gera uma roseta diferente */
function roseta(raio, k, a, voltas = 1) {
  let d = "";
  const n = Math.round(k * 22 * voltas);
  for (let i = 0; i <= n; i++) {
    const t = i / n * Math.PI * 2 * voltas, r = raio * (1 - a + a * Math.cos(k / voltas * t));
    d += (i ? "L" : "M") + (r * Math.cos(t)).toFixed(1) + " " + (r * Math.sin(t)).toFixed(1);
  }
  return d;
}
function gravar(svg, tracos) {
  for (const [r, k, a, v] of tracos) {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", roseta(r, k, a, v)); svg.append(p);
  }
}
const novoSelo = i => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "-105 -105 210 210"); s.setAttribute("aria-hidden", "true");
  gravar(s, [[100, 11 + i % 7, .3, 4], [58, 7 + i % 5, .42, 3]]); return s;
};
gravar($("#gravura"), [[490, 31, .24, 7], [330, 23, .3, 6], [190, 17, .36, 5]]);
gravar($("#selo"), [[105, 19, .3, 5], [62, 11, .4, 4]]);

/* leitor de README */
const LEITURA = [COTADOR, ...PROJETOS.filter(p => p.repo)], leitor = $("#leitor"), guia = $("#guia"), folha = $("#readme"), guardado = {};
LEITURA.forEach(p => { const b = el("button", "", p.nome); b.type = "button"; b.dataset.r = p.repo; b.addEventListener("click", () => abrirReadme(p.repo)); guia.append(b); });
async function abrirReadme(repo) {
  const p = LEITURA.find(x => x.repo === repo); if (!p) return;
  if (!leitor.open) { leitor.showModal(); raiz.style.overflow = "hidden"; }
  guia.querySelectorAll("button").forEach(b => { const s = b.dataset.r === repo; b.setAttribute("aria-current", s); if (s) guia.scrollTo({ left: b.offsetLeft - 20 }); });
  $("#l-tit").textContent = p.nome; $("#l-gh").href = GH + repo; const s = $("#l-site"); s.hidden = !p.site; if (p.site) s.href = p.site;
  leitor.dataset.r = repo; folha.textContent = "Abrindo o README…";
  try {
    if (!guardado[repo]) { const q = await fetch("readmes/" + repo + ".html"); if (!q.ok) throw 0; guardado[repo] = await q.text(); }
    if (leitor.dataset.r !== repo) return;
    folha.innerHTML = guardado[repo]; /* arquivo do próprio site, sem texto de visitantes */
  } catch { folha.textContent = "Não consegui abrir o README aqui. Use o botão Ver no GitHub."; }
  folha.scrollTop = 0; folha.classList.remove("troca"); void folha.offsetWidth; folha.classList.add("troca");
}
$("#l-fechar").addEventListener("click", () => leitor.close());
leitor.addEventListener("click", e => { if (e.target === leitor) leitor.close(); });
leitor.addEventListener("close", () => { raiz.style.overflow = ""; });
$("#ler-cotador").addEventListener("click", () => abrirReadme(COTADOR.repo));

/* demonstração de cada projeto no notebook */
const outros = $("#mais"), mesaDemo = $("#mesaDemo"), telas = $("#telas"), lista = $("#d-passos"), abas = $("#abas");
const ANGULOS = [-20, 2, 13], ESPERA = 5000;
let proj = 0, etapa = 0, relogio = 0, demoVisivel = false, manual = calmo, troca = 0;
const botoes = PROJETOS.map((p, i) => { const b = el("button", "", p.nome); b.type = "button"; b.addEventListener("click", () => mostrar(i, true)); abas.append(b); return b; });
function mudarEtapa(n) {
  etapa = n; relogio = 0;
  [...telas.children].forEach((t, i) => t.classList.toggle("on", i === n));
  [...lista.children].forEach((l, i) => { l.classList.toggle("on", i === n); l.firstChild.setAttribute("aria-pressed", i === n); });
  mesaDemo.style.setProperty("--ry", ANGULOS[n] + "deg");
}
function mostrar(i, usuario) {
  proj = (i + PROJETOS.length) % PROJETOS.length; const p = PROJETOS[proj], vez = ++troca; relogio = 0;
  botoes.forEach((b, k) => b.setAttribute("aria-pressed", k === proj));
  if (usuario) { manual = calmo; abas.scrollTo({ left: botoes[proj].offsetLeft - 20, behavior: calmo ? "auto" : "smooth" }); }
  mesaDemo.style.setProperty("--lid", "-88deg");
  const montar = () => {
    if (vez !== troca) return;
    outros.dataset.tom = proj % 3;
    $("#d-nome").textContent = p.nome; $("#d-texto").textContent = p.texto; $("#d-tec").textContent = p.tec;
    telas.replaceChildren(...p.passos.map((t, k) => { const m = el("img"); m.src = `img/telas/${p.tela}${k + 1}.webp`; m.alt = "Tela da demonstração: " + t; m.width = 1200; m.height = 750; return m; }));
    lista.replaceChildren(...p.passos.map((t, k) => { const l = el("li"), b = el("button", "", t); b.type = "button"; b.addEventListener("click", () => { manual = true; mudarEtapa(k); }); l.append(b); return l; }));
    $("#d-ler").hidden = $("#d-gh").hidden = !p.repo; if (p.repo) $("#d-gh").href = GH + p.repo;
    $("#d-site").hidden = !p.site; if (p.site) $("#d-site").href = p.site;
    const x = $("#explica"); x.classList.remove("troca"); void x.offsetWidth; if (usuario) x.classList.add("troca");
    mudarEtapa(0); mesaDemo.style.setProperty("--lid", "5deg");
  };
  usuario && !calmo ? setTimeout(montar, 480) : montar();
}
$("#d-ler").addEventListener("click", () => abrirReadme(PROJETOS[proj].repo));
$$(".setas button").forEach(b => b.addEventListener("click", () => mostrar(proj + +b.dataset.d, true)));
let toque = null;
mesaDemo.addEventListener("pointerdown", e => { toque = e.clientX; });
addEventListener("pointerup", e => { if (toque === null) return; const d = e.clientX - toque; toque = null; if (Math.abs(d) > 45) mostrar(proj + (d < 0 ? 1 : -1), true); });
addEventListener("pointercancel", () => { toque = null; });
function quadroDemo(dt) {
  if (manual || leitor.open) return;
  relogio += dt * 1000; lista.style.setProperty("--t", Math.min(1, relogio / ESPERA));
  if (relogio > ESPERA) mudarEtapa((etapa + 1) % PROJETOS[proj].passos.length);
}

/* anel 3D de certificados */
const area = $("#anelArea"), anel = $("#anel"), N = CERTIFICADOS.length, passo = 360 / N;
const CORES = ["#ff7b42", "#cfc3f7", "#f4f6f3"];
const porNomes = [...new Set(CERTIFICADOS.map(c => c.por))];
let R = 0, rot = 0, vel = 0, alvo = null, ativo = -1, arrasta = null, tocado = false, anelVisivel = false;
const placas = CERTIFICADOS.map((c, i) => {
  const e = el("div", "cert"), f = el("div", "cf"), v = el("div", "cb");
  e.style.setProperty("--cor", CORES[i % 3]);
  f.append(novoSelo(i), el("b", "", c.nome), el("small", "", c.por)); v.append(novoSelo(i));
  e.append(f, v); anel.append(e); return e;
});
$("#c-num").textContent = N;
CERTIFICADOS.forEach(c => { const l = el("li"); l.append(el("b", "", c.nome), [c.por, c.horas, c.data].filter(Boolean).join(", ")); if (c.link) { const a = el("a", "", "Verificar"); a.href = c.link; a.target = "_blank"; a.rel = "noopener"; l.append(". ", a); } if (c.aprendi) l.append(el("span", "", c.aprendi.join(". ") + ".")); $("#c-lista").append(l); });
function medir() {
  const w = placas[0].offsetWidth; R = Math.round((w + 22) / 2 / Math.tan(Math.PI / N));
  placas.forEach((p, i) => p.style.transform = `rotateY(${i * passo}deg) translateZ(${R}px)`);
  pintarAnel();
}
function pintarAnel() {
  anel.style.transform = `translateZ(${-R}px) rotateX(-5deg) rotateY(${rot}deg)`;
  const i = ((Math.round(-rot / passo) % N) + N) % N;
  if (i !== ativo) {
    ativo = i; const c = CERTIFICADOS[i], f = $("#c-ficha");
    const u = el("ul", "aprendi"); (c.aprendi || []).forEach((t, k) => { const li = el("li", "", t); li.style.animationDelay = k * 70 + "ms"; u.append(li); });
    f.replaceChildren(el("h3", "", c.nome), el("p", "", [c.por, c.horas, c.data].filter(Boolean).join(", ")), el("p", "sub", "O que eu aprendi"), u);
    (c.projeto || []).forEach(r => { const b = el("button", "ler", "Projeto: " + LEITURA.find(x => x.repo === r).nome); b.type = "button"; b.addEventListener("click", () => abrirReadme(r)); f.append(b); });
    if (c.link) { const a = el("a", "", "Verificar certificado"); a.href = c.link; a.target = "_blank"; a.rel = "noopener"; f.append(a); }
  }
}
const irPara = i => { tocado = true; const v = -i * passo; alvo = v + 360 * Math.round((rot - v) / 360); vel = 0; if (calmo) { rot = alvo; alvo = null; pintarAnel(); } };
const girar = d => irPara(Math.round(-(alvo ?? rot) / passo) + d);
$("#c-ant").addEventListener("click", () => girar(-1)); $("#c-prox").addEventListener("click", () => girar(1));
area.addEventListener("keydown", e => { if (/Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); girar(e.key === "ArrowLeft" ? -1 : 1); } });
area.addEventListener("pointerdown", e => { arrasta = { x: e.clientX, id: e.pointerId }; alvo = null; vel = 0; tocado = true; });
addEventListener("pointermove", e => { if (!arrasta || e.pointerId !== arrasta.id) return; const d = (e.clientX - arrasta.x) / R * 57.3; arrasta.x = e.clientX; rot += d; vel = d; pintarAnel(); });
const soltarAnel = () => { if (!arrasta) return; arrasta = null; const fim = rot + (calmo ? 0 : vel * 14); irPara(Math.round(-fim / passo)); };
addEventListener("pointerup", soltarAnel); addEventListener("pointercancel", soltarAnel);
function quadroAnel(dt) {
  if (arrasta) return;
  if (alvo !== null) { rot += (alvo - rot) * (1 - Math.exp(-dt * 6)); if (Math.abs(alvo - rot) < .02) { rot = alvo; alvo = null; } pintarAnel(); }
  else if (!tocado) { rot -= dt * 5; pintarAnel(); }
}

/* crachá: cordão com física (verlet) */
const palco = $("#palco"), cracha = $("#cracha"), volume = $("#volume"), [fita, risco] = $$("#cordao path");
for (let z = -4; z <= 4; z += 2) { const i = el("i"); i.style.transform = `translateZ(${z}px)`; volume.prepend(i); }
const PTS = 7; let corda = [], seg = 0, ax = 0, pega = null, giro = 0, giroAlvo = 0, ang = 0, vira = false, crachaVisivel = true;
function armar() {
  const w = palco.clientWidth, total = palco.clientHeight - cracha.offsetHeight - 78 + 30;
  ax = w / 2; seg = total / (PTS - 1);
  corda = Array.from({ length: PTS }, (_, i) => { const x = calmo ? ax : ax + i * 26, y = -30 + (calmo ? i * seg : i * 6); return { x, y, px: x, py: y }; });
  desenharCracha(0);
}
function fisica() {
  corda.forEach((p, i) => {
    if (!i || (pega && i === PTS - 1)) return;
    const vx = (p.x - p.px) * .988, vy = (p.y - p.py) * .988; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + .55;
  });
  if (pega) { const u = corda[PTS - 1]; u.px = u.x; u.py = u.y; u.x += (pega.x - u.x) * .35; u.y += (pega.y - u.y) * .35; }
  for (let k = 0; k < 14; k++) {
    corda[0].x = ax; corda[0].y = -30;
    for (let i = 1; i < PTS; i++) {
      const a = corda[i - 1], b = corda[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - seg) / d;
      const pa = i === 1 ? 0 : (i === PTS - 1 ? .85 : .5), pb = 1 - pa;
      a.x += dx * f * pa; a.y += dy * f * pa; if (!(pega && i === PTS - 1)) { b.x -= dx * f * pb; b.y -= dy * f * pb; }
    }
  }
}
function desenharCracha(t) {
  const u = corda[PTS - 1], a = corda[PTS - 2], vx = u.x - u.px;
  ang += (Math.atan2(a.x - u.x, u.y - a.y) - ang) * .25;
  giroAlvo = (vira ? 180 : 0) + lim(vx * 3.2, -38, 38) + (calmo ? 0 : Math.sin(t / 1700) * 9);
  giro += (giroAlvo - giro) * .09; if (calmo) giro = giroAlvo;
  cracha.style.transform = `translate(${u.x - cracha.offsetWidth / 2}px,${u.y - 22}px) rotate(${ang}rad)`;
  volume.style.transform = `rotateY(${giro}deg)`; volume.style.setProperty("--luz", lim(giro * 2.4, -60, 60) + "%");
  let d = `M${corda[0].x} ${corda[0].y}`;
  for (let i = 1; i < PTS - 1; i++) { const p = corda[i], q = corda[i + 1]; d += `Q${p.x} ${p.y} ${(p.x + q.x) / 2} ${(p.y + q.y) / 2}`; }
  d += `L${u.x} ${u.y}`; fita.setAttribute("d", d); risco.setAttribute("d", d);
}
let inicio = null;
cracha.addEventListener("pointerdown", e => { const r = palco.getBoundingClientRect(), u = corda[PTS - 1]; inicio = { x: e.clientX, y: e.clientY, dx: u.x - (e.clientX - r.left), dy: u.y - (e.clientY - r.top), id: e.pointerId, foi: false }; });
addEventListener("pointermove", e => {
  if (!inicio || e.pointerId !== inicio.id || calmo) return;
  if (!inicio.foi && Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) < 7) return;
  inicio.foi = true; const r = palco.getBoundingClientRect(); pega = { x: e.clientX - r.left + inicio.dx, y: e.clientY - r.top + inicio.dy };
});
let arrastou = false;
const soltar = () => { if (inicio) { arrastou = inicio.foi; inicio = null; pega = null; } };
addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
cracha.addEventListener("dragstart", e => e.preventDefault());
cracha.addEventListener("click", () => { if (arrastou) { arrastou = false; return; } vira = !vira; if (calmo) desenharCracha(0); });

/* escolha da vaga: muda crachá, texto, projetos, certificados e currículo */
function escolher(id, usuario) {
  const a = AREAS[id];
  $$("#areas button").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === id));
  $("#cargo").textContent = a.cargo; $("#m-tit").textContent = a.titulo; $("#m-txt").textContent = a.texto;
  $("#m-chips").replaceChildren(...a.chips.map(c => el("li", "", c)));
  const cv = $("#m-cv"); cv.href = a.cv; cv.textContent = "Baixar currículo desta área";
  $$(".folha").forEach(f => f.classList.toggle("on", f.getAttribute("href") === a.cv));
  botoes.forEach((b, i) => b.classList.toggle("fora", !PROJETOS[i].areas.includes(id)));
  mostrar(PROJETOS.findIndex(p => p.areas.includes(id)), false);
  placas.forEach((p, i) => p.classList.toggle("fora", !CERTIFICADOS[i].areas.includes(id)));
  if (usuario) {
    vira = false; if (!calmo) { giro -= 360; const u = corda[PTS - 1]; u.px = u.x + 9; }
    irPara(CERTIFICADOS.findIndex(c => c.areas.includes(id)));
    const g = $("#motivo .conteudo"); g.classList.remove("troca"); void g.offsetWidth; g.classList.add("troca");
  }
}
for (const [id, a] of Object.entries(AREAS)) { const b = el("button", "", a.botao); b.type = "button"; b.dataset.a = id; b.addEventListener("click", () => escolher(id, true)); $("#areas").append(b); }

/* rolagem */
const filme = $(".filme"), mesa = $(".filme .mesa"), cenas = $$(".cenas p"), vitrine = $("#vitrine"), linha = $("#linha"), itens = $$("#linha li");
function rolar() {
  const vh = innerHeight;
  raiz.style.setProperty("--sp", scrollY / Math.max(1, raiz.scrollHeight - vh));
  $(".topo").classList.toggle("solido", scrollY > 60);
  const f = filme.getBoundingClientRect(), p = calmo ? .8 : lim(-f.top / Math.max(1, f.height - vh), 0, 1);
  const entra = calmo ? 1 : faixa(vh - f.top, vh * .35, vh * 1.25), abre = suave(entra);
  mesa.style.setProperty("--lid", -86 + abre * 91 + "deg");
  mesa.style.setProperty("--ry", -34 + suave(faixa(p, 0, 1)) * 54 + "deg");
  mesa.style.setProperty("--rol", -suave(faixa(p, .12, .62)) * 52 + "%");
  const c = suave(faixa(p, .4, .68));
  mesa.style.setProperty("--cy", (1 - c) * 620 + "px"); mesa.style.setProperty("--cr", 50 - c * 66 + "deg");
  mesa.style.setProperty("--rolc", -suave(faixa(p, .6, 1)) * 62 + "%");
  if (!calmo) { const n = p < .33 ? 0 : p < .66 ? 1 : 2; cenas.forEach((x, i) => x.classList.toggle("on", i === n)); }
  const v = vitrine.getBoundingClientRect(); vitrine.style.setProperty("--g", calmo ? -14 : lim((v.top + v.height / 2 - vh / 2) / vh, -1, 1) * 46 - 10);
  const l = linha.getBoundingClientRect(), lp = lim((vh * .62 - l.top) / l.height, 0, 1); linha.style.setProperty("--p", calmo ? 1 : lp);
  itens.forEach(i => i.classList.toggle("on", calmo || i.offsetTop < lp * l.height + 4));
}
let pend = false;
addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; rolar(); }); } }, { passive: true });

const visao = new IntersectionObserver(es => es.forEach(e => {
  if (e.target === area) anelVisivel = e.isIntersecting;
  if (e.target === mesaDemo) demoVisivel = e.isIntersecting;
  if (e.target === palco) crachaVisivel = e.isIntersecting;
  if (e.target.id === "barra" && e.isIntersecting) { const a = new Date(2026, 9, 1), b = new Date(2029, 11, 1); e.target.style.setProperty("--v", lim((Date.now() - a) / (b - a) * 100, 4, 100) + "%"); }
}));
[area, palco, mesaDemo, $("#barra")].forEach(e => visao.observe(e));

let largura = 0;
function ajustar() { if (innerWidth === largura) return; largura = innerWidth; medir(); armar(); rolar(); }
addEventListener("resize", ajustar);
escolher("crm", false); ajustar();
document.fonts?.ready.then(rolar);

let antes = performance.now(), sobra = 0;
function quadro(t) {
  const dt = Math.min(.05, (t - antes) / 1000); antes = t;
  if (crachaVisivel) { sobra += dt; while (sobra > 1 / 60) { fisica(); sobra -= 1 / 60; } desenharCracha(t); }
  if (anelVisivel) quadroAnel(dt);
  if (demoVisivel) quadroDemo(dt);
  requestAnimationFrame(quadro);
}
if (!calmo) requestAnimationFrame(quadro);
