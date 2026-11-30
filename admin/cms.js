// ---------- Painel administrativo (CMS) da Trilha GCM ----------
// Acesso só por /admin. Usa o mesmo banco de questões (questoes/*.js) e o mesmo banco de revisões (revisoes.js, ramo dados).
let user = null;
const SUBJ = { esp: "Conhecimentos Específicos", leg: "Legislação", por: "Língua Portuguesa", rl: "Raciocínio Lógico", inf: "Noções de Informática", cg: "Conhecimentos Gerais" };
const ORDER = ["esp", "leg", "por", "rl", "inf", "cg"];
const EXAM = new Date("2026-12-20T14:45:00-03:00");
const ST = { pendente: ["Pendente", "pend"], aprovada: ["Aprovada", "apr"], editada: ["Editada", "edi"], recusada: ["Recusada", "rec"], original: ["Sem revisão", ""] };
const $ = s => document.getElementById(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const L4 = "ABCD";

// mesma numeração do app do estudante (os ids de progresso batem)
const _cnt = {};
QS.forEach(x => { _cnt[x.s] = (_cnt[x.s] || 0) + 1; x.id = x.s + "-" + _cnt[x.s]; });
revInit();

const stOf = x => x.rev ? x.rev.st : (x.revisar ? "pendente" : "original");
const tipoOf = x => x.revisar ? "elab" : x.src ? "prova" : /simulado/i.test(x.arquivo || "") ? "sim" : "base";
const TIPO = { elab: "Elaborada pelo Claude", prova: "Prova real", sim: "Simulado do Vale", base: "Banco original" };
function origemOf(x) {
  if (x.revisar) return origemTxt(x);
  if (x.src) return x.src;
  return `${TIPO[tipoOf(x)]} (${x.arquivo || "lote desconhecido"})`;
}
const tag = st => `<span class="tag ${ST[st][1]}">${ST[st][0]}</span>`;
const short = (t, n = 120) => t.length > n ? t.slice(0, n) + "..." : t;

// ---------- Login e rotas ----------
function admLogin() {
  const u = $("lu").value.trim().toLowerCase(), p = $("lp").value;
  if (USERS[u] && USERS[u] === p && ADMINS.has(u)) { user = u; try { localStorage.setItem("gcm_adm_sess", u); } catch (e) {} start(); }
  else $("lerr").textContent = ADMINS.has(u) || !USERS[u] ? "Usuário ou senha incorretos." : "Este usuário não tem acesso ao painel.";
}
function admLogout() { try { localStorage.removeItem("gcm_adm_sess"); } catch (e) {} location.hash = ""; location.reload(); }
function start() {
  $("login").classList.add("hide"); $("shell").classList.remove("hide");
  onRevChange = () => { paintSync(); paintMenu(); if (!drawerUid && !busyTyping()) route(); };
  route(); revPull(); paintSync();
}
const busyTyping = () => { const a = document.activeElement; return a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest("#drawer, .content"); };
const VIEWS = { painel: ["📊", "Painel"], fila: ["📝", "Fila de revisão"], banco: ["🗂️", "Banco de questões"], morto: ["🗃️", "Arquivo morto"], hist: ["🕘", "Histórico"], lotes: ["📦", "Lotes"], config: ["⚙️", "Sincronização e ajustes"] };
let curView = "painel", drawerUid = null;
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const m = h.match(/^q=([a-z0-9]+)/);
  if (m) { drawerUid = m[1]; if (!VIEWS[curView]) curView = "banco"; }
  else { drawerUid = null; curView = VIEWS[h] ? h : "painel"; }
  paintMenu(); $("ttl").textContent = VIEWS[curView][1];
  ({ painel: vPainel, fila: vFila, banco: vBanco, morto: vMorto, hist: vHist, lotes: vLotes, config: vConfig })[curView]();
  paintDrawer();
}
window.addEventListener("hashchange", () => { if (user) route(); });
function nav(v) { if (location.hash === "#" + v) route(); else location.hash = v; }
function openQ(uid) { location.hash = "q=" + uid; }
function closeQ() { history.replaceState(null, "", "#" + curView); drawerUid = null; route(); }
function paintMenu() {
  const c = revCounts();
  const bd = { fila: c.pend, morto: c.morto };
  $("menu").innerHTML = `<div class="sep">Conteúdo</div>` + Object.entries(VIEWS).map(([k, [ic, n]]) =>
    (k === "lotes" ? `<div class="sep">Gestão</div>` : "") +
    `<a href="#${k}" class="${curView === k ? "on" : ""}"><span class="ic">${ic}</span>${n}${bd[k] ? `<span class="bd">${bd[k]}</span>` : ""}</a>`).join("");
}
function paintSync() {
  const n = Object.keys(REV_PEND).length, tok = revToken();
  let cls = "ok", txt = revSync.st || (REV.atualizado ? "Banco lido · última gravação " + dtBR(REV.atualizado) : "Banco lido");
  if (revSync.busy) { cls = "warn"; txt = "Enviando..."; }
  else if (n && !tok) { cls = "warn"; txt = `${n} revisão(ões) só neste aparelho · falta o token`; }
  else if (n) { cls = "bad"; txt = `${n} revisão(ões) aguardando envio · ${revSync.st || ""}`; }
  $("sync").innerHTML = `<span class="dot ${cls}"></span><span>${esc(txt)}</span>${n && tok ? ` <button class="btn" style="padding:4px 10px" onclick="revPush()">Enviar</button>` : ""}`;
}
let toastT;
function toast(m) { let t = document.querySelector(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); } t.textContent = m; clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 3200); }
function twoClick(btn, fn) { if (btn.dataset.armed) { fn(); return; } btn.dataset.armed = 1; const o = btn.innerHTML; btn.innerHTML = "Clique de novo para confirmar"; setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.innerHTML = o; } }, 4000); }

// ---------- Painel ----------
function vPainel() {
  const c = revCounts(), feitas = c.tot - c.pend, dias = Math.max(0, Math.floor((EXAM - new Date()) / 864e5));
  const recs = Object.values(revAll()).sort((a, b) => b.data.localeCompare(a.data)).slice(0, 8);
  const byS = ORDER.map(s => {
    const all = QS_ALL.filter(x => x.s === s);
    return { s, at: all.filter(x => stOf(x) !== "recusada").length, el: all.filter(x => x.revisar).length, pe: all.filter(x => stOf(x) === "pendente").length, pr: all.filter(x => x.src).length };
  });
  const pct = n => c.tot ? n / c.tot * 100 : 0;
  $("view").innerHTML = `
  <div class="grid g4">
    <div class="card kpi"><div class="l">Questões ativas no app</div><div class="n">${QS.length}</div><div class="s">${QS_ALL.length} no banco, ${c.morto} no arquivo morto</div></div>
    <div class="card kpi"><div class="l">Pendentes de revisão</div><div class="n">${c.pend}</div><div class="bar" style="margin-top:8px"><i style="width:${pct(feitas)}%"></i></div><div class="s">${feitas} de ${c.tot} elaboradas já revisadas</div></div>
    <div class="card kpi"><div class="l">Revisões registradas</div><div class="n">${Object.keys(revAll()).length}</div><div class="s">${c.apr} aprovadas · ${c.edi} editadas · ${c.rec} recusadas · ${c.outras} em outras questões</div></div>
    <div class="card kpi"><div class="l">Dias até a prova</div><div class="n">${dias}</div><div class="s">20/12/2026 · banca IBGP</div></div>
  </div>
  <div class="grid g3" style="margin-top:16px">
    <div class="card"><h3>Revisão das questões elaboradas pelo Claude</h3>
      <div class="sbar"><i style="width:${pct(c.apr)}%;background:var(--ok)"></i><i style="width:${pct(c.edi)}%;background:var(--info)"></i><i style="width:${pct(c.rec)}%;background:var(--bad)"></i><i style="width:${pct(c.pend)}%;background:var(--acc)"></i></div>
      <p class="small mut">${tag("aprovada")} ${c.apr} &nbsp; ${tag("editada")} ${c.edi} &nbsp; ${tag("recusada")} ${c.rec} &nbsp; ${tag("pendente")} ${c.pend}</p>
      ${c.pend ? `<button class="btn acc" onclick="nav('fila')">Continuar a revisão (${c.pend})</button>` : `<p>Todas revisadas. 🎉</p>`}
      <h3 style="margin-top:22px">Por matéria</h3>
      <table><tr><th>Matéria</th><th>Ativas</th><th>Prova real</th><th>Elaboradas</th><th>Pendentes</th></tr>
      ${byS.map(r => `<tr class="click" onclick="bancoFiltro({s:'${r.s}'})"><td>${SUBJ[r.s]}</td><td>${r.at}</td><td>${r.pr}</td><td>${r.el}</td><td>${r.pe ? `<b>${r.pe}</b>` : "0"}</td></tr>`).join("")}</table>
    </div>
    <div>
    <div class="card"><h3>Por banca</h3>
      <table>${bancasOrd().slice(0, 10).map(([bn, n]) => `<tr class="click" onclick="bancoFiltro({banca:'${esc(bn).replace(/'/g, "\\'")}'})"><td>${bn === "IBGP" ? `<span class="tag pend">IBGP</span> banca do concurso` : esc(bn)}</td><td style="text-align:right"><b>${n}</b></td></tr>`).join("")}</table>
      <p class="small mut">${bancasOrd().length} classificações no total. Inéditas e simulados do Vale não têm banca de origem.</p></div>
    <div class="card" style="margin-top:16px"><h3>Atividade recente</h3>
      ${recs.length ? recs.map(r => `<div class="li" onclick="openQ('${r.uid}')"><div class="small mut">${dtBR(r.data)} · ${esc(r.perfil)} ${tag(r.st)}</div><div class="t">${esc(r.inicio)}</div><div class="small mut">${esc(r.edicao)}</div></div>`).join("") : `<div class="empty">Nenhuma revisão registrada ainda.</div>`}
      ${recs.length ? `<button class="btn" style="margin-top:10px" onclick="nav('hist')">Ver histórico completo</button>` : ""}
    </div>
    </div>
  </div>`;
}

// ---------- Fila de revisão ----------
let filaSel = null, filaS = "", filaArq = "";
function filaLista() { return QS_ALL.filter(x => stOf(x) === "pendente" && (!filaS || x.s === filaS) && (!filaArq || x.arquivo === filaArq)); }
function vFila() {
  const lst = filaLista();
  if (!lst.find(x => x.uid === filaSel)) filaSel = lst[0] ? lst[0].uid : null;
  const arqs = [...new Set(QS_ALL.filter(x => stOf(x) === "pendente").map(x => x.arquivo))];
  const x = QS_ALL.find(q => q.uid === filaSel);
  $("view").innerHTML = `
  <div class="tools">
    <select onchange="filaS=this.value;vFila()"><option value="">Todas as matérias</option>${ORDER.map(s => `<option value="${s}" ${filaS === s ? "selected" : ""}>${SUBJ[s]}</option>`).join("")}</select>
    <select onchange="filaArq=this.value;vFila()"><option value="">Todos os lotes</option>${arqs.map(a => `<option ${filaArq === a ? "selected" : ""}>${esc(a)}</option>`).join("")}</select>
    <span class="mut small">${lst.length} pendente(s) · atalhos: <span class="kbd">A</span> aprovar <span class="kbd">E</span> ajustar <span class="kbd">R</span> recusar <span class="kbd">J</span>/<span class="kbd">K</span> próxima/anterior</span>
  </div>
  ${!lst.length ? `<div class="card empty">Nenhuma questão pendente com esses filtros. 🎉</div>` : `
  <div class="split">
    <div class="card" style="padding:0"><div class="list">${lst.map((q, i) => `<div class="li ${q.uid === filaSel ? "on" : ""}" onclick="filaSel='${q.uid}';vFila()"><div class="small mut">${i + 1}. ${SUBJ[q.s]} · ${esc(q.t)}</div><div class="t">${esc(q.text)}</div></div>`).join("")}</div></div>
    <div>${detalhe(x, true)}</div>
  </div>`}`;
  const li = document.querySelector(".li.on"); if (li) li.scrollIntoView({ block: "nearest" });
}
function filaMove(d) { const lst = filaLista(), i = lst.findIndex(x => x.uid === filaSel); if (!lst.length) return; filaSel = lst[(i + d + lst.length) % lst.length].uid; vFila(); }
document.addEventListener("keydown", e => {
  if (!user || curView !== "fila" || drawerUid || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  const k = e.key.toLowerCase();
  if (k === "j") filaMove(1); else if (k === "k") filaMove(-1);
  else if (k === "a" && filaSel) acAprovar(filaSel);
  else if (k === "e" && filaSel) openQ(filaSel);
  else if (k === "r" && $("mot_" + filaSel)) { e.preventDefault(); $("mot_" + filaSel).focus(); }
});

// Cartão de detalhe (fila e gaveta)
function preview(q) {
  return `<div class="preview"><div class="q">${esc(q.text)}</div>
    ${q.opts.map((o, i) => `<div class="opt ${i === q.a ? "r" : ""}"><b>${L4[i]})</b><span>${esc(o)}</span></div>`).join("")}
    <div class="box e"><b>Comentário.</b> ${esc(q.exp)}</div><div class="box t"><b>Pegadinha.</b> ${esc(q.trap)}</div></div>`;
}
function metaCard(x) {
  const r = x.rev;
  return `<div class="meta">
    <div>ID no app</div><div>${x.id} <span class="mut small">(chave ${x.uid})</span></div>
    <div>Matéria</div><div>${SUBJ[x.s]} · fase ${x.f}</div>
    <div>Tópico</div><div>${esc(x.t)}</div>
    <div>Banca</div><div>${esc(x.banca)}${x.bancas && x.bancas.length > 1 ? ` <span class="small mut">(fonte cita também ${esc(x.bancas.filter(b => b !== x.banca).join(", "))})</span>` : ""}</div>
    <div>Origem</div><div>${esc(origemOf(x))}</div>
    <div>Lote</div><div>${esc(x.arquivo || "?")}</div>
    ${x.criada ? `<div>Criada em</div><div>${esc(x.criada)}</div>` : ""}
    <div>Situação</div><div>${tag(stOf(x))} ${r ? esc(revLine(r)) : ""}${r && r.motivo ? `<br><span class="small">Motivo: ${esc(r.motivo)}</span>` : ""}</div>
    ${x.links && x.links.length ? `<div>Conferir em</div><div>${x.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join(" · ")}</div>` : ""}
    ${x.ec && x.ec.length ? `<div>Aulas</div><div>${x.ec.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join(" · ")}</div>` : ""}
  </div>
  ${r && r.hist && r.hist.length ? `<details style="margin-top:10px"><summary class="small mut">Histórico desta questão (${r.hist.length + 1})</summary>${r.hist.concat([r]).reverse().map(o => `<div class="small" style="margin-top:6px">${tag(o.st)} ${esc(revLine(o))}</div>`).join("")}</details>` : ""}`;
}
function diffCard(x) {
  const b = x._base, out = [];
  if (x.text !== b.text) out.push(`<b>Enunciado</b>\n<del>${esc(b.text)}</del>\n<ins>${esc(x.text)}</ins>`);
  b.opts.forEach((o, i) => { if (o !== x.opts[i]) out.push(`<b>Alternativa ${L4[i]}</b>\n<del>${esc(o)}</del>\n<ins>${esc(x.opts[i])}</ins>`); });
  if (x.a !== b.a) out.push(`<b>Gabarito</b> <del>${L4[b.a]}</del> → <ins>${L4[x.a]}</ins>`);
  if (x.exp !== b.exp) out.push(`<b>Comentário</b>\n<del>${esc(b.exp)}</del>\n<ins>${esc(x.exp)}</ins>`);
  if (x.trap !== b.trap) out.push(`<b>Pegadinha</b>\n<del>${esc(b.trap)}</del>\n<ins>${esc(x.trap)}</ins>`);
  if (x.t !== b.t) out.push(`<b>Tópico</b> <del>${esc(b.t)}</del> → <ins>${esc(x.t)}</ins>`);
  if (x.f !== b.f) out.push(`<b>Fase</b> <del>${b.f}</del> → <ins>${x.f}</ins>`);
  return out.length ? `<div class="card" style="margin-top:16px"><h3>Diferenças em relação ao texto original do lote</h3>${out.map(d => `<div class="diff">${d}</div>`).join("")}</div>` : "";
}
function acoes(x) {
  const st = stOf(x);
  if (st === "recusada") return `<div class="actions"><button class="btn pri" onclick="acStatus('${x.uid}','pendente','tirada do arquivo morto, devolvida para revisão')">Tirar do arquivo morto</button><button class="btn" onclick="openQ('${x.uid}')">Abrir no editor</button></div>`;
  return `<div class="actions">
    <button class="btn ok" onclick="acAprovar('${x.uid}')">✓ Aprovar como está</button>
    <button class="btn pri" onclick="openQ('${x.uid}')">✎ Ajustar</button>
    ${st === "aprovada" || st === "editada" ? `<button class="btn" onclick="acStatus('${x.uid}','pendente','devolvida para revisão')">Voltar para pendentes</button>` : ""}
  </div>
  <div class="rowf" style="margin-top:10px"><input id="mot_${x.uid}" class="fi" placeholder="Motivo da recusa (opcional). Enter recusa." onkeydown="if(event.key==='Enter')acRecusar('${x.uid}')">
  <button class="btn bad" style="white-space:nowrap" onclick="twoClick(this,()=>acRecusar('${x.uid}'))">✗ Recusar</button></div>`;
}
function detalhe(x, inFila) {
  if (!x) return "";
  return `<div class="card">${metaCard(x)}${acoes(x)}</div><div style="margin-top:16px">${preview(x)}</div>${diffCard(x)}`;
}

// ---------- Ações ----------
const QX = uid => QS_ALL.find(q => q.uid === uid);
const keepCampos = x => x.rev && x.rev.campos;
function after(msg) { toast(msg); route(); }
function acAprovar(uid) { const x = QX(uid); revSave(x, "aprovada", keepCampos(x), keepCampos(x) ? "aprovada com os ajustes anteriores" : "aprovada sem alterações"); after("Aprovada ✓"); }
function acRecusar(uid) { const x = QX(uid), el = (drawerUid && document.querySelector("#drawer #mot_" + uid)) || $("mot_" + uid), m = el ? el.value.trim() : ""; revSave(x, "recusada", keepCampos(x), "recusada" + (m ? " (" + m + ")" : "") + ", enviada ao arquivo morto", m); if (drawerUid) closeQ(); after("Recusada, foi para o arquivo morto"); }
function acStatus(uid, st, ed) { const x = QX(uid); revSave(x, st, keepCampos(x), ed); after("Situação atualizada"); }
function acDesfazer(uid) { const x = QX(uid); revSave(x, x.revisar ? "pendente" : "aprovada", null, "ajustes desfeitos, texto original do lote restaurado"); after("Texto original restaurado"); }

// ---------- Gaveta: editor de qualquer questão ----------
function paintDrawer() {
  const x = drawerUid && QX(drawerUid);
  if (!x) { $("drawer").innerHTML = ""; return; }
  $("drawer").innerHTML = `<div class="drawer-bg" onclick="closeQ()"></div><div class="drawer">
   <div class="dh"><b>Editar questão ${x.id} ${tag(stOf(x))}</b><button class="btn" onclick="closeQ()">Fechar ✕</button></div>
   <div class="db"><div class="ed">
    <div class="card">
      <h3>Conteúdo</h3>
      <label class="f">Enunciado</label><textarea id="e_text" class="fi" style="min-height:120px" oninput="livePrev()">${esc(x.text)}</textarea>
      ${x.opts.map((o, i) => `<label class="f">Alternativa ${L4[i]}</label><textarea id="e_o${i}" class="fi" oninput="livePrev()">${esc(o)}</textarea>`).join("")}
      <div class="rowf" style="gap:12px">
        <div style="flex:1"><label class="f">Gabarito</label><select id="e_a" class="fi" onchange="livePrev()">${[0, 1, 2, 3].map(i => `<option value="${i}" ${i === x.a ? "selected" : ""}>${L4[i]}</option>`).join("")}</select></div>
        <div style="flex:1"><label class="f">Fase</label><select id="e_f" class="fi">${[1, 2, 3, 4].map(i => `<option ${i === x.f ? "selected" : ""}>${i}</option>`).join("")}</select></div>
      </div>
      <label class="f">Tópico</label><input id="e_t" class="fi" value="${esc(x.t)}">
      <label class="f">Comentário</label><textarea id="e_exp" class="fi" style="min-height:110px" oninput="livePrev()">${esc(x.exp)}</textarea>
      <label class="f">Pegadinha</label><textarea id="e_trap" class="fi" oninput="livePrev()">${esc(x.trap)}</textarea>
      <label class="f">Observação da revisão (vai para o registro)</label><input id="e_obs" class="fi" placeholder="Ex.: pena atualizada pela Lei 15.384/2026">
      <div id="e_err" class="small" style="color:var(--bad);margin-top:8px"></div>
      <div class="actions"><button class="btn ok" onclick="salvarEdicao()">Salvar ajuste</button>
      ${x.rev && x.rev.campos ? `<button class="btn" onclick="twoClick(this,()=>acDesfazer('${x.uid}'))">Desfazer ajustes (voltar ao original)</button>` : ""}</div>
    </div>
    <div>
      <div class="card"><h3>Como o estudante vê</h3><div id="e_prev">${preview(x)}</div></div>
      <div class="card" style="margin-top:16px"><h3>Dados e revisão</h3>${metaCard(x)}${acoes(x)}</div>
      ${diffCard(x)}
    </div>
   </div></div></div>`;
}
function lerForm() {
  return { text: $("e_text").value.trim(), opts: [0, 1, 2, 3].map(i => $("e_o" + i).value.trim()), a: +$("e_a").value, exp: $("e_exp").value.trim(), trap: $("e_trap").value.trim(), t: $("e_t").value.trim(), f: +$("e_f").value };
}
function livePrev() { $("e_prev").innerHTML = preview(lerForm()); }
function salvarEdicao() {
  const x = QX(drawerUid), b = x._base, n = lerForm();
  const DASH = /[—–]/;
  let err = "";
  if (n.text.length < 15) err = "Enunciado vazio ou curto demais.";
  else if (n.opts.some(o => !o)) err = "As 4 alternativas precisam estar preenchidas.";
  else if (new Set(n.opts.map(o => o.toLowerCase())).size < 4) err = "Há alternativas repetidas.";
  else if (n.exp.length < 40) err = "Comentário curto demais (mínimo 40 caracteres).";
  else if (n.trap.length < 10) err = "Pegadinha curta demais.";
  else if (n.t.length < 3) err = "Tópico vazio.";
  else if ([n.text, n.exp, n.trap, ...n.opts].some(s => DASH.test(s))) err = "Tire os travessões (— ou –): o padrão do banco não usa.";
  if (err) { $("e_err").textContent = err; return; }
  const mud = [];
  if (n.text !== x.text) mud.push("enunciado");
  n.opts.forEach((o, i) => { if (o !== x.opts[i]) mud.push("alternativa " + L4[i]); });
  if (n.a !== x.a) mud.push(`gabarito ${L4[x.a]} para ${L4[n.a]}`);
  if (n.exp !== x.exp) mud.push("comentário");
  if (n.trap !== x.trap) mud.push("pegadinha");
  if (n.t !== x.t) mud.push("tópico");
  if (n.f !== x.f) mud.push("fase " + x.f + " para " + n.f);
  if (!mud.length) { $("e_err").textContent = "Nada mudou. Para manter como está, use Aprovar."; return; }
  const campos = {};
  ["text", "a", "exp", "trap", "t", "f"].forEach(k => { if (n[k] !== b[k]) campos[k] = n[k]; });
  if (n.opts.some((o, i) => o !== b.opts[i])) campos.opts = n.opts;
  const obs = $("e_obs").value.trim();
  revSave(x, "editada", campos, "editada (" + mud.join(", ") + ")" + (obs ? ": " + obs : ""));
  toast("Ajuste salvo ✓"); route();
}

// ---------- Banco de questões ----------
function bancasOrd() { const c = {}; QS_ALL.forEach(x => { c[x.banca] = (c[x.banca] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]); }
let BF = { q: "", s: "", tipo: "", st: "", arq: "", f: "", banca: "", pg: 0 };
function bancoFiltro(o) { BF = Object.assign({ q: "", s: "", tipo: "", st: "", arq: "", f: "", banca: "", pg: 0 }, o); nav("banco"); }
function bancoLista() {
  const q = BF.q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return QS_ALL.filter(x => (!BF.s || x.s === BF.s) && (!BF.tipo || tipoOf(x) === BF.tipo) && (!BF.st || stOf(x) === BF.st) && (!BF.arq || x.arquivo === BF.arq) && (!BF.f || x.f === +BF.f) && (!BF.banca || x.banca === BF.banca) &&
    (!q || x.id === q || x.uid === q || [x.text, x.t, x.exp, x.trap, ...x.opts].join(" ").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q)));
}
function vBanco() {
  const lst = bancoLista(), PS = 50, pgs = Math.max(1, Math.ceil(lst.length / PS));
  BF.pg = Math.min(BF.pg, pgs - 1);
  const arqs = [...new Set(QS_ALL.map(x => x.arquivo))];
  const sel = (k, opts, all) => `<select onchange="BF.${k}=this.value;BF.pg=0;vBanco()"><option value="">${all}</option>${opts.map(([v, n]) => `<option value="${v}" ${String(BF[k]) === String(v) ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
  $("view").innerHTML = `
  <div class="tools">
    <input type="search" id="bq" placeholder="Buscar no enunciado, alternativas, comentário, tópico ou ID (ex.: leg-120)" value="${esc(BF.q)}" oninput="BF.q=this.value;BF.pg=0;clearTimeout(window._bt);window._bt=setTimeout(()=>{vBanco();const i=$('bq');i.focus();i.setSelectionRange(i.value.length,i.value.length)},250)">
    ${sel("s", ORDER.map(s => [s, SUBJ[s]]), "Matéria")}
    ${sel("tipo", Object.entries(TIPO), "Origem")}
    ${sel("st", Object.entries(ST).map(([k, v]) => [k, v[0]]), "Situação")}
    ${sel("f", [[1, "Fase 1"], [2, "Fase 2"], [3, "Fase 3"], [4, "Fase 4"]], "Fase")}
    ${sel("banca", bancasOrd().map(([b, n]) => [b, b + " (" + n + ")"]), "Banca")}
    ${sel("arq", arqs.map(a => [a, a]), "Lote")}
    <button class="btn" onclick="BF={q:'',s:'',tipo:'',st:'',arq:'',f:'',banca:'',pg:0};vBanco()">Limpar</button>
    <button class="btn" onclick="csvBanco()">Exportar CSV</button>
  </div>
  <div class="card" style="padding:0;overflow:auto">
  <table><tr><th>ID</th><th>Matéria / tópico</th><th>Enunciado</th><th>Gab.</th><th>Banca / origem</th><th>Situação</th></tr>
  ${lst.slice(BF.pg * PS, BF.pg * PS + PS).map(x => `<tr class="click" onclick="openQ('${x.uid}')"><td class="small id">${x.id}</td><td class="small"><b>${SUBJ[x.s]}</b><br><span class="mut">${esc(x.t)}</span></td><td>${esc(short(x.text, 160))}</td><td><b>${L4[x.a]}</b></td><td class="small"><b>${esc(x.banca)}</b><br><span class="mut">${TIPO[tipoOf(x)]}</span></td><td>${tag(stOf(x))}</td></tr>`).join("") || `<tr><td colspan="6" class="empty">Nenhuma questão encontrada.</td></tr>`}
  </table></div>
  <div class="pager"><span class="mut small">${lst.length} questão(ões) · página ${BF.pg + 1} de ${pgs}</span>
    <button class="btn" ${BF.pg ? "" : "disabled"} onclick="BF.pg--;vBanco();scrollTo(0,0)">‹ Anterior</button>
    <button class="btn" ${BF.pg < pgs - 1 ? "" : "disabled"} onclick="BF.pg++;vBanco();scrollTo(0,0)">Próxima ›</button></div>`;
}
function baixar(nome, txt, tipo) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: tipo })); a.download = nome;
  document.body.appendChild(a); a.click(); a.remove();
}
const csvCell = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
function csvBanco() {
  const rows = [["id", "chave", "materia", "topico", "fase", "enunciado", "A", "B", "C", "D", "gabarito", "banca", "origem", "lote", "situacao", "registro"]].concat(
    bancoLista().map(x => [x.id, x.uid, SUBJ[x.s], x.t, x.f, x.text, ...x.opts, L4[x.a], x.banca, origemOf(x), x.arquivo, ST[stOf(x)][0], x.rev ? revLine(x.rev) : ""]));
  baixar("banco-questoes.csv", "﻿" + rows.map(r => r.map(csvCell).join(";")).join("\n"), "text/csv");
}

// ---------- Arquivo morto ----------
function vMorto() {
  const lst = QS_ALL.filter(x => stOf(x) === "recusada").sort((a, b) => b.rev.data.localeCompare(a.rev.data));
  $("view").innerHTML = `<p class="mut">Questões recusadas saem do estudo de todos os aparelhos, mas continuam guardadas aqui. Podem voltar para a fila a qualquer momento.</p>
  <div class="card" style="padding:0;overflow:auto"><table><tr><th>Recusada em</th><th>Questão</th><th>Motivo</th><th>Por</th><th></th></tr>
  ${lst.map(x => `<tr><td class="small">${dtBR(x.rev.data)}</td><td><a href="#q=${x.uid}">${x.id}</a> · ${esc(short(x.text, 140))}<div class="small mut">${SUBJ[x.s]} · ${esc(x.t)}</div></td><td class="small">${esc(x.rev.motivo || "sem motivo informado")}</td><td class="small">${esc(x.rev.perfil)}</td>
  <td><button class="btn" onclick="acStatus('${x.uid}','pendente','tirada do arquivo morto, devolvida para revisão')">Restaurar</button></td></tr>`).join("") || `<tr><td colspan="5" class="empty">O arquivo morto está vazio.</td></tr>`}
  </table></div>`;
}

// ---------- Histórico ----------
let HF = "";
function histLista() {
  const out = [];
  Object.values(revAll()).forEach(r => { (r.hist || []).forEach(h => out.push(Object.assign({ uid: r.uid, inicio: r.inicio, s: r.s }, h))); out.push(r); });
  return out.filter(r => !HF || r.st === HF).sort((a, b) => b.data.localeCompare(a.data));
}
function vHist() {
  const lst = histLista();
  $("view").innerHTML = `<div class="tools"><select onchange="HF=this.value;vHist()"><option value="">Todas as ações</option>${["aprovada", "editada", "recusada", "pendente"].map(k => `<option value="${k}" ${HF === k ? "selected" : ""}>${ST[k][0]}</option>`).join("")}</select>
  <span class="mut small">${lst.length} registro(s)</span><button class="btn" onclick="csvHist()">Exportar CSV</button></div>
  <div class="card" style="padding:0;overflow:auto"><table><tr><th>Data</th><th>Perfil</th><th>Ação</th><th>Questão</th><th>Registro</th></tr>
  ${lst.map(r => `<tr class="click" onclick="openQ('${r.uid}')"><td class="small">${dtBR(r.data)}</td><td class="small">${esc(r.perfil)}</td><td>${tag(r.st)}</td><td class="small">${esc(short(r.inicio || "", 90))}</td><td class="small">${esc(r.edicao)}</td></tr>`).join("") || `<tr><td colspan="5" class="empty">Nenhum registro ainda.</td></tr>`}
  </table></div>`;
}
function csvHist() {
  const rows = [["data", "perfil", "acao", "chave", "questao", "registro"]].concat(histLista().map(r => [r.data, r.perfil, r.st, r.uid, r.inicio, r.edicao]));
  baixar("historico-revisoes.csv", "﻿" + rows.map(r => r.map(csvCell).join(";")).join("\n"), "text/csv");
}

// ---------- Lotes ----------
function vLotes() {
  const arqs = [...new Set(QS_ALL.map(x => x.arquivo))];
  $("view").innerHTML = `<div class="card" style="padding:0;overflow:auto"><table><tr><th>Lote (arquivo)</th><th>Questões</th><th>Origem</th><th>Matérias</th><th>Pendentes</th><th>Recusadas</th></tr>
  ${arqs.map(a => { const l = QS_ALL.filter(x => x.arquivo === a), sc = {}; l.forEach(x => sc[x.s] = (sc[x.s] || 0) + 1);
    const tps = [...new Set(l.map(tipoOf))].map(t => TIPO[t]).join(", ");
    return `<tr class="click" onclick="bancoFiltro({arq:'${a}'})"><td><b>${esc(a)}</b>${l[0] && l[0].criada ? `<div class="small mut">criado em ${esc(l[0].criada)}</div>` : ""}</td><td>${l.length}</td><td class="small">${tps}</td><td class="small">${ORDER.filter(s => sc[s]).map(s => `${s} ${sc[s]}`).join(" · ")}</td><td>${l.filter(x => stOf(x) === "pendente").length}</td><td>${l.filter(x => stOf(x) === "recusada").length}</td></tr>`; }).join("")}
  </table></div><p class="small mut">Lotes novos entram pelo repositório (pasta questoes/), com validação automática. Aqui você revisa e ajusta o conteúdo já publicado.</p>`;
}

// ---------- Sincronização e ajustes ----------
function vConfig() {
  const t = revToken(), n = Object.keys(REV_PEND).length;
  $("view").innerHTML = `<div class="grid g2">
  <div class="card"><h3>Gravar no banco de revisões</h3>
    <p class="mut">As revisões ficam no arquivo <a href="https://github.com/${REV_REPO.owner}/${REV_REPO.repo}/blob/${REV_REPO.branch}/${REV_REPO.path}" target="_blank" rel="noopener">revisoes.json</a> (ramo ${REV_REPO.branch}) e valem para todos os aparelhos. Para gravar, este navegador precisa de um token do GitHub da conta dona do repositório.</p>
    <ol class="small mut" style="padding-left:18px;line-height:1.6"><li>GitHub › Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token</li><li>Repository access: só <b>guilnunes/trilhagcm</b></li><li>Permissions › Contents: <b>Read and write</b></li><li>Copie o token e cole abaixo</li></ol>
    <label class="f">Token do GitHub</label><input id="tok" class="fi" type="password" autocomplete="off" placeholder="${t ? "token salvo neste navegador" : "github_pat_..."}">
    <div class="actions"><button class="btn pri" onclick="salvarTok()">Salvar e testar</button>${t ? `<button class="btn bad" onclick="twoClick(this,()=>{localStorage.removeItem('gcm_rev_token');revSync.st='Token removido deste navegador.';paintSync();vConfig()})">Remover token</button>` : ""}</div>
    <p class="small mut">O token fica só neste navegador, nunca no código do app. Não salve em computador de outra pessoa.</p>
    <p><span class="dot ${t ? "ok" : "warn"}" style="display:inline-block"></span> ${t ? "Token configurado" : "Sem token: revisões ficam só neste navegador"} · ${n} na fila de envio</p>
  </div>
  <div class="card"><h3>Banco e cópias de segurança</h3>
    <div class="actions" style="margin-top:0">
      <button class="btn" onclick="revPull().then(ok=>toast(ok?'Banco relido ✓':'Não consegui ler o banco agora'))">Reler o banco agora</button>
      ${n && t ? `<button class="btn pri" onclick="revPush()">Enviar fila agora (${n})</button>` : ""}
      <button class="btn" onclick="baixar('revisoes-gcm.json', JSON.stringify({versao:1,exportado:new Date().toISOString(),revisoes:revAll()},null,1),'application/json')">Baixar revisões (.json)</button>
    </div>
    <label class="f">Importar revisões de um arquivo .json (entram na fila e são enviadas ao banco)</label>
    <input type="file" accept=".json,application/json" onchange="importar(this.files[0])">
    <h3 style="margin-top:22px">Acesso</h3>
    <p class="small mut">Painel: este endereço (/admin), sem link no app. Usuário admin também entra no app do estudante normalmente; lá, na correção de cada questão, aparece um atalho para abri-la aqui.</p>
    <p class="small mut">Usuários e senhas ficam em revisoes.js. São só para separar perfis: quem garante a gravação é o token.</p>
    <div class="actions"><a class="btn" href="../" target="_blank" rel="noopener" style="text-decoration:none">Abrir visão do estudante ↗</a><button class="btn" onclick="admLogout()">Sair do painel</button></div>
  </div></div>`;
}
async function salvarTok() {
  const v = $("tok").value.trim(); if (!v) return;
  try { localStorage.setItem("gcm_rev_token", v); } catch (e) {}
  toast("Testando o token...");
  try {
    const r = await fetch(`https://api.github.com/repos/${REV_REPO.owner}/${REV_REPO.repo}`, { headers: { Authorization: "Bearer " + v, Accept: "application/vnd.github+json" } });
    const d = r.ok ? await r.json() : null;
    revSync.st = d && d.permissions && d.permissions.push ? "Token com permissão de escrita ✓" : "O GitHub não confirmou permissão de escrita (" + r.status + ")";
  } catch (e) { revSync.st = "Token salvo; sem internet para testar"; }
  toast(revSync.st); await revPush(); vConfig(); paintSync();
}
function importar(f) {
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const d = JSON.parse(rd.result), rv = d.revisoes || {}, uids = new Set(QS_ALL.map(x => x.uid));
      let n = 0; Object.entries(rv).forEach(([k, r]) => { if (uids.has(k) && r && r.st && r.data) { const a = revAll()[k]; if (!a || a.data < r.data) { REV_PEND[k] = r; n++; } } });
      lsSet("gcm_rev_pend", REV_PEND); applyRev(); toast(n + " revisão(ões) importada(s)"); revPush(); route();
    } catch (e) { toast("Arquivo inválido"); }
  };
  rd.readAsText(f);
}

// ---------- Início ----------
(function () {
  $("lp").addEventListener("keydown", e => { if (e.key === "Enter") admLogin(); });
  try { const u = localStorage.getItem("gcm_adm_sess"); if (u && ADMINS.has(u)) { user = u; start(); return; } } catch (e) {}
  $("lu").focus();
})();
