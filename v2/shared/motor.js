/* Motor das versões v2. window.MODO = "a" (registro só no Miro), "b" (registro só no site) ou "c" (site gera card para o Miro). */
{
const C = window.T35, E = C.ETAPAS, N = E.length, MODO = window.MODO || "b";
const NOME = {a: "Versão A · Miro", b: "Versão B · Site", c: "Versão C · Site + Miro"}[MODO];
const LS = "t35v2-" + MODO;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
let S = {team: 0, resp: {}, veredito: "", reqs: []};
try { const s = JSON.parse(localStorage.getItem(LS) || "null"); if (s) S = Object.assign(S, s); } catch (e) {}
const save = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} };
let atual = 0, seg = 0, rodando = false, tick = null;

function idx() { const m = /^#etapa-(\d+)$/.exec(location.hash); const i = m ? +m[1] - 1 : 0; return Math.min(N - 1, Math.max(0, i)); }

function planta(i) {
  const W = 190, H = 120, G = 10;
  let s = "";
  for (let k = 0; k < N; k++) {
    const x = (k % 3) * (W + G) + 5, y = Math.floor(k / 3) * (H + G) + 5, on = k === i;
    s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="${on ? "#fff7ec" : "#eef3ef"}" stroke="${on ? "#d9431e" : "#c9d8ce"}" stroke-width="${on ? 3 : 1.5}"/>`;
    s += `<text x="${x + 10}" y="${y + 22}" font-family="Archivo,sans-serif" font-weight="800" font-size="16" fill="${on ? "#d9431e" : "#7d8f85"}">${String(k).padStart(2, "0")}</text>`;
    if (on && E[k].plenaria) ["Evitar", "Detectar", "Devolver"].forEach((lb, t) => {
      const cx = x + 8 + t * 59;
      s += `<rect x="${cx}" y="${y + 34}" width="55" height="${H - 44}" rx="4" fill="#d9431e" opacity="${0.55 + t * 0.2}"/>`;
      s += `<text x="${cx + 27}" y="${y + H - 16}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#fff">${lb}</text>`;
    });
    else if (on) for (let t = 1; t <= 5; t++) {
      const cx = x + 10 + (t - 1) * 35;
      s += `<rect x="${cx}" y="${y + 34}" width="30" height="${H - 44}" rx="4" fill="${t === S.team ? "#d9431e" : "#e3e9e5"}"/>`;
      s += `<text x="${cx + 15}" y="${y + H - 16}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="12" fill="${t === S.team ? "#fff" : "#4d6258"}">E${t}</text>`;
    }
  }
  return `<svg viewBox="0 0 600 400" role="img" aria-label="Planta do board Miro: 9 frames; o frame ${String(i).padStart(2, "0")} e a coluna da Equipe ${S.team} estão destacados">${s}</svg>`;
}
function miroBtn() { return C.MIRO_URL && /^https:\/\//.test(C.MIRO_URL) ? `<a class="btn pri" href="${esc(C.MIRO_URL)}" target="_blank" rel="noopener">Abrir o board no Miro</a>` : `<span class="nota">O professor projeta o link do board.</span>`; }
function postits(et) { return `<div class="postits">${et.miro.postits.map(p => `<div class="postit ${p[0]}">${esc(p[1])}</div>`).join("")}</div>`; }

function blocoMiro(et, i) {
  const ehRede = et.id === "redes", ehPlen = et.plenaria;
  return `<section class="bloco leaf" aria-labelledby="hm"><h2 id="hm">Registre no Miro</h2>
  <div class="miro" style="margin-top:12px"><div>
   <ol class="passos"><li>${miroBtn()}</li><li>Vá ao frame <b>${esc(et.miro.frame)}</b>.</li>
   <li>${ehPlen ? "Mova seus post-its para a coluna certa do frame da Plenária." : `Na coluna <b>Equipe ${S.team}</b>${ehRede ? ` (${esc(C.REDE[S.team])})` : ""}, cole ${et.miro.postits.length === 1 ? "este post-it" : `estes ${et.miro.postits.length} post-its`}, na mesma cor:`}</li></ol>
   ${postits(et)}<p class="nota" style="margin-top:10px">Escreva curto: uma ideia por post-it, com o artigo quando houver.</p></div>
   <figure class="planta" style="margin:0">${planta(i)}<figcaption class="nota">Frame ${String(i).padStart(2, "0")} · coluna Equipe ${S.team}</figcaption></figure></div></section>`;
}

function campo(f, curto) {
  const v = S.resp[f.k] || "", lim = curto ? 220 : 0;
  return `<label class="f" for="f-${f.k}">${esc(f.l)}${f.h ? `<small>${esc(f.h)}</small>` : ""}</label><textarea id="f-${f.k}" data-k="${f.k}"${lim ? ` maxlength="${lim}"` : ""}>${esc(v)}</textarea>${lim ? `<div class="cont" data-c="${f.k}">${v.length}/${lim}</div>` : ""}`;
}
function vered() { return `<label class="f">Veredito da equipe</label><div class="seg" id="vered">${["Pode", "Não pode", "Depende"].map(v => `<button type="button" data-v="${v}" aria-pressed="${S.veredito === v}">${v}</button>`).join("")}</div>`; }
function reqForm() {
  return `<form id="reqf"><div class="row" style="margin-top:8px"><select id="rq_tipo" aria-label="Tipo" style="flex:1 1 140px"><option>Preventivo</option><option>Reativo</option></select>
  <select id="rq_obj" aria-label="Objetivo para o titular" style="flex:1 1 200px">${C.OBJETIVOS.map(o => `<option>${o}</option>`).join("")}</select></div>
  <label class="f" for="rq_comp">Componente</label><select id="rq_comp">${C.COMPONENTES.map(o => `<option>${o}</option>`).join("")}</select>
  <label class="f" for="rq_tit">Requisito</label><input type="text" id="rq_tit" maxlength="140" placeholder="Ex.: descarte do frame bruto na câmera em até 1 s">
  <label class="f" for="rq_ac">Critério de aceite e artigo</label><textarea id="rq_ac" maxlength="220" placeholder="Como verificar que funciona? Qual artigo atende?"></textarea>
  <div class="row" style="margin-top:10px;justify-content:space-between"><span class="msg" id="rq_msg" aria-live="polite"></span><button class="btn pri" type="submit">Adicionar requisito</button></div></form>
  <div id="reqs">${listaReqs()}</div>`;
}
function listaReqs() {
  const p = S.reqs.filter(r => r.tipo === "Preventivo").length, q = S.reqs.length - p;
  return `<p class="nota" style="margin-top:12px">${p} preventivo(s) · ${q} reativo(s) · meta: 2 + 2</p>` + S.reqs.map((r, j) => `<div class="req"><div class="chips"><span class="chip${r.tipo === "Reativo" ? " r" : ""}">${esc(r.tipo)}</span><span class="chip">${esc(r.comp)}</span><span class="chip">${esc(r.obj)}</span></div><h4>${esc(r.tit)}</h4><p>${esc(r.ac)}</p><button class="btn sm" type="button" data-del="${j}" style="margin-top:6px">Remover</button></div>`).join("");
}

function cardTexto(et) {
  const L = [`E${S.team} · ${et.curto}`];
  if (et.veredito) L.push(`Veredito: ${S.veredito || "—"}`);
  if (et.id === "redes") L[0] += ` · ${C.REDE[S.team]}`;
  (et.campos || []).forEach(f => L.push(`${f.card}: ${(S.resp[f.k] || "—").trim()}`));
  if (et.requisitos) S.reqs.forEach(r => L.push(`[${r.tipo}] ${r.comp}: ${r.tit} · aceite: ${r.ac}`));
  return L.join("\n");
}
function todosCards() { return E.filter(e => !e.plenaria).map(cardTexto).join("\n\n"); }
function registro() {
  const L = [`T35 · Equipe ${S.team} · ${C.REDE[S.team] || ""}`, ""];
  E.forEach(e => { if (e.plenaria) return; L.push(`## ${e.titulo}`); if (e.veredito) L.push(`Veredito: ${S.veredito || "—"}`); (e.campos || []).forEach(f => L.push(`${f.l}\n${S.resp[f.k] || "—"}`)); if (e.requisitos) S.reqs.forEach((r, j) => L.push(`${j + 1}. [${r.tipo} · ${r.obj} · ${r.comp}] ${r.tit} · aceite: ${r.ac}`)); L.push(""); });
  return L.join("\n");
}

function blocoSite(et, i) {
  if (et.plenaria) {
    const txt = MODO === "c" ? todosCards() : registro();
    return `<section class="bloco"><h2>${MODO === "c" ? "Todos os cards da equipe" : "Registro da equipe"}</h2><p class="nota">${MODO === "c" ? "Confira se todos os cards estão no Miro. Se faltou algum, copie daqui." : "Copie e envie ao professor pelo canal da turma."}</p><pre class="registro">${esc(txt)}</pre><button class="btn pri" type="button" id="copiaTudo">${MODO === "c" ? "Copiar todos os cards" : "Copiar registro da equipe"}</button>${MODO === "c" ? `<div class="miro" style="margin-top:16px"><div><p>No Miro, vá ao frame <b>${esc(et.miro.frame)}</b> e mova 1 card preventivo e 1 reativo para a coluna certa.</p>${miroBtn()}</div><figure class="planta" style="margin:0">${planta(i)}</figure></div>` : ""}</section>`;
  }
  let h = `<section class="bloco"><h2>${MODO === "c" ? "Preencha e gere o card" : "Registro da equipe"}</h2>`;
  if (et.veredito) h += vered();
  (et.campos || []).forEach(f => h += campo(f, MODO === "c"));
  if (et.requisitos) h += reqForm();
  h += `<p class="msg" id="salvo" aria-live="polite"></p></section>`;
  if (MODO === "c") h += `<section class="bloco leaf"><h2>Card para o Miro</h2><div class="miro" style="margin-top:12px"><div><div class="card-miro" id="card">${esc(cardTexto(et))}</div><div class="row" style="margin-top:12px"><button class="btn alerta" type="button" id="copiaCard">Copiar card</button>${miroBtn()}</div><p class="nota">Cole como post-it no frame <b>${esc(et.miro.frame)}</b>, coluna <b>Equipe ${S.team}</b>.</p></div><figure class="planta" style="margin:0">${planta(i)}<figcaption class="nota">Frame ${String(i).padStart(2, "0")} · coluna Equipe ${S.team}</figcaption></figure></div></section>`;
  return h;
}

function render() {
  atual = idx(); const et = E[atual];
  $("#trilha").innerHTML = E.map((e, k) => `<a href="#etapa-${k + 1}" class="${k < atual ? "feito" : k === atual ? "agora" : ""}" aria-label="Etapa ${k + 1}: ${esc(e.curto)}"${k === atual ? ' aria-current="step"' : ""}></a>`).join("");
  $("#onde").innerHTML = `<span><b>Etapa ${atual + 1} de ${N}</b> · ${esc(et.curto)}</span><span>${atual < N - 1 ? `Depois: ${esc(E[atual + 1].curto)}` : "Última etapa"}</span>`;
  let h = `<div class="meta"><span>${et.min} min</span><span class="relogio"><strong id="rel">${fmt(et.min * 60 - seg)}</strong><button class="btn sm" type="button" id="relgo">${rodando ? "Pausar" : "Iniciar"}</button></span></div><h1>${esc(et.titulo)}</h1>`;
  if (et.texto) h += et.texto;
  if (et.conceitos) h += `<div class="grid2">${et.conceitos.map(c => `<article class="conc"><h3>${c.t}</h3><p class="law">${c.law}</p><p>${c.d}</p><p class="nota">${c.ex}</p><p class="q"><b>Pergunta-relâmpago:</b> ${c.q}</p></article>`).join("")}</div>`;
  if (et.redes) h += `<p>A rede da sua equipe está destacada.</p><div class="grid2">${et.redes.map(r => `<article class="rede${r.eq === S.team ? " minha" : ""}"><span class="tag">Equipe ${r.eq}</span><h3 style="margin-top:6px">${r.n}</h3><p>${r.w}</p><p><b>${r.q}</b></p></article>`).join("")}</div>`;
  h += MODO === "a" ? blocoMiro(et, atual) : blocoSite(et, atual);
  $("#etapa").innerHTML = h;
  $("#ant").disabled = atual === 0; $("#prox").disabled = atual === N - 1;
  $("#navlbl").textContent = `${atual + 1} / ${N}`;
  $("#selteam").value = String(S.team || "");
}
function fmt(s) { const n = Math.max(0, s), m = Math.floor(n / 60), r = n % 60; return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0"); }
function setTeam(t) { S.team = t; save(); $("#gate").hidden = true; render(); }

function copiar(t) { const ok = () => flash("Copiado."); try { navigator.clipboard.writeText(t).then(ok, () => dlg(t)); } catch (e) { dlg(t); } }
function dlg(t) { $("#dlgt").value = t; try { $("#dlg").showModal(); } catch (e) { $("#dlg").setAttribute("open", ""); } }
function flash(m) { const el = $("#salvo") || $("#rq_msg"); if (el) { el.textContent = m; setTimeout(() => { if (el.textContent === m) el.textContent = ""; }, 2500); } }

document.addEventListener("input", e => {
  const k = e.target.dataset && e.target.dataset.k; if (!k) return;
  S.resp[k] = e.target.value; save();
  const c = document.querySelector(`[data-c="${k}"]`); if (c) c.textContent = `${e.target.value.length}/${e.target.maxLength}`;
  const card = $("#card"); if (card) card.textContent = cardTexto(E[atual]);
  const s = $("#salvo"); if (s) s.textContent = "Salvo neste navegador.";
});
document.addEventListener("click", e => {
  const t = e.target.closest("button,[data-t]"); if (!t) return;
  if (t.dataset.v) { S.veredito = t.dataset.v; save(); render(); }
  else if (t.dataset.del) { S.reqs.splice(+t.dataset.del, 1); save(); render(); }
  else if (t.dataset.t) setTeam(+t.dataset.t);
  else if (t.id === "copiaCard") copiar(cardTexto(E[atual]));
  else if (t.id === "copiaTudo") copiar(MODO === "c" ? todosCards() : registro());
  else if (t.id === "relgo") { rodando = !rodando; clearInterval(tick); if (rodando) tick = setInterval(() => { seg++; const r = $("#rel"); if (r) r.textContent = fmt(E[atual].min * 60 - seg); if (seg >= E[atual].min * 60) { rodando = false; clearInterval(tick); } }, 1000); t.textContent = rodando ? "Pausar" : "Iniciar"; }
  else if (t.id === "ant" && atual > 0) location.hash = "etapa-" + atual;
  else if (t.id === "prox" && atual < N - 1) location.hash = "etapa-" + (atual + 2);
  else if (t.id === "dlgc") { try { $("#dlg").close(); } catch (x) { $("#dlg").removeAttribute("open"); } }
});
document.addEventListener("submit", e => {
  if (e.target.id !== "reqf") return; e.preventDefault();
  const tit = $("#rq_tit").value.trim(), ac = $("#rq_ac").value.trim();
  if (tit.length < 4) { $("#rq_msg").textContent = "Escreva o requisito."; return; }
  S.reqs.push({tipo: $("#rq_tipo").value, obj: $("#rq_obj").value, comp: $("#rq_comp").value, tit, ac}); save(); render();
  const m = $("#rq_msg"); if (m) m.textContent = "Requisito registrado.";
});
$("#selteam").addEventListener("change", e => { const t = +e.target.value; if (t) setTeam(t); });
window.addEventListener("hashchange", () => { seg = 0; rodando = false; clearInterval(tick); render(); window.scrollTo(0, 0); });

$("#versao").textContent = NOME;
$("#gate").hidden = !!S.team;
render();
}
