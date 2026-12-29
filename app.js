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

/* visor de projeto: testar e ler o README */
const VISOR = [COTADOR, LOJA, ...PROJETOS], LEITURA = VISOR, leitor = $("#leitor"), guia = $("#guia"), folha = $("#readme"), palcoDemo = $("#demo"), guardado = {};
let aberto = null, modo = "testar";
VISOR.forEach((p, i) => { if (!i) guia.append(el("b", "", "Em destaque")); if (i === 2) guia.append(el("b", "", "Outros projetos")); const b = el("button", "", p.nome); b.type = "button"; b.dataset.n = p.nome; b.addEventListener("click", () => abrirProjeto(p, modo)); guia.append(b); });
function abrirProjeto(p, querido, origem) {
  modo = querido === "readme" && !p.repo ? "testar" : querido;
  if (!leitor.open) {
    leitor.showModal(); raiz.style.overflow = "hidden";
    if (origem && !calmo) { const o = origem.getBoundingClientRect(), d = leitor.getBoundingClientRect(); leitor.animate([{ transform: `translate(${o.left + o.width / 2 - d.left - d.width / 2}px,${o.top + o.height / 2 - d.top - d.height / 2}px) scale(${o.width / d.width},${o.height / d.height})`, opacity: .3 }, { transform: "none", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.2,.9,.2,1)" }); }
  }
  guia.querySelectorAll("button").forEach(b => { const s = b.dataset.n === p.nome; b.setAttribute("aria-current", s); if (s) guia.scrollTo({ left: b.offsetLeft - 20 }); });
  $("#l-tit").textContent = p.nome; const g = $("#l-gh"), s = $("#l-site"); g.hidden = !p.repo; if (p.repo) g.href = GH + p.repo; s.hidden = !p.site; if (p.site) s.href = p.site;
  $("#v-readme").hidden = !p.repo; $("#v-testar").setAttribute("aria-pressed", modo === "testar"); $("#v-readme").setAttribute("aria-pressed", modo === "readme");
  $("#v-nota").textContent = modo === "testar" ? p.nota : ""; palcoDemo.hidden = modo !== "testar"; folha.hidden = modo !== "readme";
  if (aberto !== p) { palcoDemo.replaceChildren(); palcoDemo.dataset.d = ""; aberto = p; }
  if (modo === "testar") { if (palcoDemo.dataset.d !== p.demo) { palcoDemo.dataset.d = p.demo; palcoDemo.className = "d-" + p.demo; DEMOS[p.demo](palcoDemo); palcoDemo.scrollTop = 0; } } else carregarReadme(p.repo);
}
const abrirReadme = repo => abrirProjeto(VISOR.find(x => x.repo === repo), "readme");
async function carregarReadme(repo) {
  leitor.dataset.r = repo; folha.textContent = "Abrindo o README…";
  try {
    if (!guardado[repo]) { const q = await fetch("readmes/" + repo + ".html"); if (!q.ok) throw 0; guardado[repo] = await q.text(); }
    if (leitor.dataset.r !== repo) return;
    folha.innerHTML = guardado[repo]; /* arquivo do próprio site, sem texto de visitantes */
  } catch { folha.textContent = "Não consegui abrir o README aqui. Use o botão Ver no GitHub."; }
  folha.scrollTop = 0;
}
$("#v-testar").addEventListener("click", () => abrirProjeto(aberto, "testar")); $("#v-readme").addEventListener("click", () => abrirProjeto(aberto, "readme"));
$("#l-fechar").addEventListener("click", () => leitor.close());
leitor.addEventListener("click", e => { if (e.target === leitor) leitor.close(); });
leitor.addEventListener("close", () => { raiz.style.overflow = ""; palcoDemo.replaceChildren(); palcoDemo.dataset.d = ""; aberto = null; });
$("#ler-cotador").addEventListener("click", () => abrirReadme(COTADOR.repo));
$$("[data-testar]").forEach(b => b.addEventListener("click", () => abrirProjeto(VISOR.find(p => p.demo === b.dataset.testar), "testar", b.dataset.testar === "loja" ? $("#lojaTelas") : $(".filme .tampa"))));
$(".filme .note").addEventListener("click", () => abrirProjeto(COTADOR, "testar", $(".filme .tampa"))); $("#lojaTelas").addEventListener("click", () => abrirProjeto(LOJA, "testar", $("#lojaTelas")));

/* loja em destaque: três passos no celular */
const lojaPassos = $$("#l-passos li"), lojaTelas = $$("#lojaTelas img"), soltos = $$(".solto"); let lojaN = 0, lojaT = 0, lojaVista = false, lojaMao = calmo;
function passoLoja(i) { lojaN = i; lojaT = 0; [lojaPassos, lojaTelas, soltos].forEach(g => g.forEach((e, k) => e.classList.toggle("on", k === i))); }
lojaPassos.forEach((l, i) => l.firstChild.addEventListener("click", () => { lojaMao = true; passoLoja(i); })); passoLoja(0);
function quadroLoja(dt) { if (lojaMao || leitor.open) return; lojaT += dt * 1000; $("#l-passos").style.setProperty("--t", Math.min(1, lojaT / 5000)); if (lojaT > 5000) passoLoja((lojaN + 1) % 3); }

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
$("#d-testar").addEventListener("click", () => abrirProjeto(PROJETOS[proj], "testar", $("#mesaDemo .tampa")));
$("#d-ler").addEventListener("click", () => abrirReadme(PROJETOS[proj].repo));
$$(".setas button").forEach(b => b.addEventListener("click", () => mostrar(proj + +b.dataset.d, true)));
let toque = null;
mesaDemo.addEventListener("pointerdown", e => { toque = e.clientX; });
addEventListener("pointerup", e => { if (toque === null) return; const d = e.clientX - toque; toque = null; if (Math.abs(d) < 6 && mesaDemo.contains(e.target)) return abrirProjeto(PROJETOS[proj], "testar", $("#mesaDemo .tampa")); if (Math.abs(d) > 45) mostrar(proj + (d < 0 ? 1 : -1), true); });
addEventListener("pointercancel", () => { toque = null; });
function quadroDemo(dt) {
  if (manual || leitor.open) return;
  relogio += dt * 1000; lista.style.setProperty("--t", Math.min(1, relogio / ESPERA));
  if (relogio > ESPERA) mudarEtapa((etapa + 1) % PROJETOS[proj].passos.length);
}

/* anel 3D de certificados */
const area = $("#anelArea"), anel = $("#anel"), N = CERTIFICADOS.length, passo = 360 / N;
const CORES = ["#e0ac3f", "#ece5d6", "#f7f6f3"];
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

/* nome: cada letra engorda perto do cursor */
const letras = [];
$$("#nome span").forEach(l => { const t = l.textContent; l.textContent = ""; l.setAttribute("aria-hidden", "true"); [...t].forEach(ch => { const i = el("i", "", ch === " " ? "\u00a0" : ch); l.append(i); letras.push({ e: i, f: 0, alvo: 0 }); }); });
const mira = { x: 0, y: 0 };
if (matchMedia("(pointer:fine)").matches && !calmo) $("#inicio").addEventListener("pointermove", e => {
  mira.x = e.clientX / innerWidth - .5; mira.y = e.clientY / innerHeight - .5;
  letras.forEach(l => { const b = l.e.getBoundingClientRect(), d = Math.hypot(e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2); l.alvo = Math.max(0, 1 - d / 210); });
});
$("#inicio").addEventListener("pointerleave", () => letras.forEach(l => l.alvo = 0));
function quadroNome() {
  for (const l of letras) if (Math.abs(l.alvo - l.f) > .004) { l.f += (l.alvo - l.f) * .14; l.e.style.fontVariationSettings = `"wght" ${850 - l.f * 620},"wdth" ${120 - l.f * 38}`; l.e.style.transform = `translateY(${-l.f * 9}px)`; }
}

/* malha 3D em WebGL: a gravura do certificado em volume */
const malha = (() => {
  const c = $("#malha"), gl = c.getContext("webgl", { alpha: true, antialias: true }); if (!gl) return null;
  const vs = `attribute vec2 a;uniform float t,s,asp,esc;uniform vec2 m,cen;varying float v;
  void main(){float u=a.x*6.28318,f=a.y*6.28318;float q=u*5.+f+t*.35;float r=.98+.4*cos(q)+.1*sin(u*3.+t*.5);
  vec3 p=vec3(r*cos(u),r*sin(u),.52*sin(q)+.16*cos(u*4.-t*.6));p*=1.+s*.9;
  float ax=.75+m.y*.7+s*1.1,ay=-.35+m.x*.9+t*.05;p.yz=mat2(cos(ax),sin(ax),-sin(ax),cos(ax))*p.yz;p.xz=mat2(cos(ay),sin(ay),-sin(ay),cos(ay))*p.xz;
  float z=3.4-p.z;v=clamp((p.z+1.5)/3.,0.,1.)*(1.-s*.8);gl_Position=vec4((p.xy*esc/z)*vec2(1./asp,1.)+cen,0.,1.);}`;
  const fs = `precision mediump float;varying float v;void main(){vec3 c=mix(vec3(.4,.4,.42),vec3(.95,.82,.5),smoothstep(.45,1.,v));gl_FragColor=vec4(c,1.)*(.10+.55*v*v);}`;
  const pr = gl.createProgram();
  for (const [tp, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(tp); gl.shaderSource(h, src); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) return null; gl.attachShader(pr, h); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
  const L = innerWidth > 900 ? 64 : 40, S = 300, d = []; for (let j = 0; j < L; j++) for (let i = 0; i < S; i++) d.push(i / S, j / L, (i + 1) / S, j / L);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); c.classList.add("viva");
  const u = n => gl.getUniformLocation(pr, n), U = { t: u("t"), s: u("s"), asp: u("asp"), esc: u("esc"), m: u("m"), cen: u("cen") }; let mx = 0, my = 0;
  return {
    medir() { const k = Math.min(devicePixelRatio || 1, 1.75); c.width = c.clientWidth * k; c.height = c.clientHeight * k; gl.viewport(0, 0, c.width, c.height); },
    pintar(ms) {
      mx += (mira.x - mx) * .05; my += (mira.y - my) * .05; const w = c.width / c.height, largo = innerWidth > 900;
      gl.uniform1f(U.t, ms / 1000); gl.uniform1f(U.s, calmo ? 0 : lim(scrollY / innerHeight, 0, 1)); gl.uniform1f(U.asp, w); gl.uniform1f(U.esc, largo ? 2.7 : 1.7);
      gl.uniform2f(U.m, mx, my); gl.uniform2f(U.cen, largo ? .48 : .1, largo ? 0 : -.35); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.LINES, 0, d.length / 2);
    }
  };
})();

/* habilidades que caem e podem ser jogadas */
const caixa = $("#caixa"), fisicaOk = !calmo && window.Matter; let motor = null, pecas = [], gancho = null, caixaVista = false, caixaPronta = false;
if (!fisicaOk) caixa.classList.add("parada");
else {
  motor = Matter.Engine.create({ gravity: { y: 1.15 } });
  caixa.addEventListener("pointerdown", e => {
    const p = pecas.find(q => q.e === e.target); if (!p) return; const r = caixa.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    gancho = { id: e.pointerId, c: Matter.Constraint.create({ pointA: { x, y }, bodyB: p.b, pointB: { x: x - p.b.position.x, y: y - p.b.position.y }, stiffness: .16, damping: .08, length: 0 }) }; Matter.Composite.add(motor.world, gancho.c);
  });
  addEventListener("pointermove", e => { if (gancho && e.pointerId === gancho.id) { const r = caixa.getBoundingClientRect(); gancho.c.pointA = { x: lim(e.clientX - r.left, 0, r.width), y: lim(e.clientY - r.top, 0, r.height) }; } });
  const larga = () => { if (gancho) { Matter.Composite.remove(motor.world, gancho.c); gancho = null; } };
  addEventListener("pointerup", larga); addEventListener("pointercancel", larga);
}
function soltarPecas() {
  if (!fisicaOk) return; gancho = null; Matter.Composite.clear(motor.world, false);
  const w = caixa.clientWidth, h = caixa.clientHeight, fixo = { isStatic: true, friction: .6 }, B = Matter.Bodies;
  const nova = [B.rectangle(w / 2, h + 50, w * 3, 100, fixo), B.rectangle(-50, 0, 100, h * 6, fixo), B.rectangle(w + 50, 0, 100, h * 6, fixo)];
  pecas = $$("#m-chips li").map((e, i) => { const pw = e.offsetWidth, ph = e.offsetHeight, b = B.rectangle(pw / 2 + 12 + Math.random() * Math.max(1, w - pw - 24), -60 - i * 78, pw, ph, { chamfer: { radius: ph / 2 - 1 }, restitution: .42, friction: .35, angle: (Math.random() - .5) * .9 }); return { e, b, pw, ph }; });
  Matter.Composite.add(motor.world, [...nova, ...pecas.map(p => p.b)]); caixaPronta = true; pintarPecas();
}
const pintarPecas = () => pecas.forEach(p => { p.e.style.transform = `translate(${p.b.position.x - p.pw / 2}px,${p.b.position.y - p.ph / 2}px) rotate(${p.b.angle}rad)`; });

/* escolha da vaga: muda crachá, texto, projetos, certificados e currículo */
function escolher(id, usuario) {
  const a = AREAS[id];
  $$("#areas button").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === id));
  $("#cargo").textContent = a.cargo; $("#m-tit").textContent = a.titulo; $("#m-txt").textContent = a.texto;
  $("#m-chips").replaceChildren(...a.chips.map(c => el("li", "", c)));
  caixaPronta = false; if (caixaVista) soltarPecas(); else if (fisicaOk) $$("#m-chips li").forEach(l => l.style.transform = "translateY(-200px)");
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
const historia = $("#sobre"), caps = $$("#caps li"), cortinas = $$(".filme,.certs,.fim"), filme = $(".filme"), mesa = $(".filme .mesa"), cenas = $$(".cenas p"), vitrine = $("#vitrine"), linha = $("#linha"), itens = $$("#linha li");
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
  const hh = historia.getBoundingClientRect(), hp = lim(-hh.top / Math.max(1, hh.height - vh), 0, 1) * 4.7 - .35, cap = lim(Math.round(hp), 0, 4), res = lim(hp - cap, -.5, .5);
  $("#rolo").style.setProperty("--a", (cap + (cap === 0 && res < 0 || cap === 4 && res > 0 ? 0 : 4 * res * res * res)) * 46 + "deg");
  caps.forEach((l, i) => { l.classList.toggle("on", i === cap); l.classList.toggle("foi", i < cap); });
  if (!calmo) cortinas.forEach(x => x.style.setProperty("--cl", 1 - suave(faixa(vh - x.getBoundingClientRect().top, 0, vh * .8))));
  const v = vitrine.getBoundingClientRect(); vitrine.style.setProperty("--g", calmo ? -14 : lim((v.top + v.height / 2 - vh / 2) / vh, -1, 1) * 46 - 10);
  const l = linha.getBoundingClientRect(), lp = lim((vh * .62 - l.top) / l.height, 0, 1); linha.style.setProperty("--p", calmo ? 1 : lp);
  itens.forEach(i => i.classList.toggle("on", calmo || i.offsetTop < lp * l.height + 4));
}
let pend = false;
addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; rolar(); }); } }, { passive: true });

const visao = new IntersectionObserver(es => es.forEach(e => {
  if (e.target === vitrine) lojaVista = e.isIntersecting;
  if (e.target === caixa) { caixaVista = e.isIntersecting; if (caixaVista && !caixaPronta) soltarPecas(); }
  if (e.target === area) anelVisivel = e.isIntersecting;
  if (e.target === mesaDemo) demoVisivel = e.isIntersecting;
  if (e.target === palco) crachaVisivel = e.isIntersecting;
  if (e.target.id === "barra" && e.isIntersecting) { const a = new Date(2026, 9, 1), b = new Date(2029, 11, 1); e.target.style.setProperty("--v", lim((Date.now() - a) / (b - a) * 100, 4, 100) + "%"); }
}));
[area, palco, caixa, vitrine, mesaDemo, $("#barra")].forEach(e => visao.observe(e));

$("#curriculo").addEventListener("pointermove", e => { if (calmo || e.pointerType === "touch") return; const f = $(".folhas"); f.style.setProperty("--fx", (e.clientX / innerWidth - .5) * 22 + "deg"); f.style.setProperty("--fy", (e.clientY / innerHeight - .5) * -14 + "deg"); });

let largura = 0;
function ajustar() { if (innerWidth === largura) return; largura = innerWidth; medir(); armar(); malha?.medir(); if (caixaPronta) soltarPecas(); rolar(); if (calmo) malha?.pintar(4000); }
addEventListener("resize", ajustar);
escolher("crm", false); ajustar();
document.fonts?.ready.then(rolar);

let antes = performance.now(), sobra = 0;
function quadro(t) {
  const dt = Math.min(.05, (t - antes) / 1000); antes = t;
  if (crachaVisivel) { sobra += dt; while (sobra > 1 / 60) { fisica(); sobra -= 1 / 60; } desenharCracha(t); }
  if (scrollY < innerHeight * 1.2) { malha?.pintar(t); quadroNome(); }
  if (caixaVista && motor) { Matter.Engine.update(motor, 1000 / 60); pintarPecas(); }
  if (anelVisivel) quadroAnel(dt);
  if (demoVisivel) quadroDemo(dt);
  if (lojaVista) quadroLoja(dt);
  requestAnimationFrame(quadro);
}
if (!calmo) requestAnimationFrame(quadro);
