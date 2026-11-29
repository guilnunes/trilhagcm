// ---------- Perfil admin: questões a revisar ----------
// Banco de revisões: arquivo revisoes.json no ramo "dados" do repositório (fora do ramo main protegido).
// Todos os usuários LEEM esse arquivo ao abrir o app (sem senha, o repositório é público).
// Só quem tem um token do GitHub com permissão de escrita no repositório GRAVA nele (o admin configura o token no próprio aparelho).
// Enquanto não há token ou internet, as revisões ficam na fila deste aparelho e são enviadas depois.
const ADMINS = new Set(["admin"]);
const REV_REPO = { owner: "guilnunes", repo: "trilhagcm", branch: "dados", path: "revisoes.json" };
const REV_API = `https://api.github.com/repos/${REV_REPO.owner}/${REV_REPO.repo}/contents/${REV_REPO.path}`;
const REV_RAW = `https://raw.githubusercontent.com/${REV_REPO.owner}/${REV_REPO.repo}/${REV_REPO.branch}/${REV_REPO.path}`;
const QS_ALL = [];          // todas as questões, inclusive as do arquivo morto
let REV = { versao: 1, atualizado: null, revisoes: {} };   // cópia do banco (última leitura)
let REV_PEND = {};          // revisões feitas neste aparelho ainda não enviadas
let revSync = { st: "", busy: false };
let admTab = "pend";

const isAdmin = () => ADMINS.has(user);
function hashTxt(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const revToken = () => { try { return localStorage.getItem("gcm_rev_token") || ""; } catch (e) { return ""; } };
const dtBR = iso => { try { return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }); } catch (e) { return iso; } };

// Chamado pelo app logo depois de numerar as questões (os ids de progresso não mudam quando uma questão vai para o arquivo morto).
function revInit() {
  QS.forEach(x => {
    x.uid = hashTxt(x.s + "|" + x.text + "|" + x.opts.join("|"));   // id estável da questão no banco de revisões
    x._base = { text: x.text, opts: x.opts.slice(), a: x.a, exp: x.exp, trap: x.trap };
    QS_ALL.push(x);
  });
  REV = lsGet("gcm_rev_cache", REV);
  REV_PEND = lsGet("gcm_rev_pend", {});
  applyRev();
}
const revAll = () => Object.assign({}, REV.revisoes || {}, REV_PEND);
const revOf = x => revAll()[x.uid];
function applyRev() {
  const all = revAll();
  QS.length = 0;
  QS_ALL.forEach(x => {
    const r = all[x.uid];
    Object.assign(x, x._base, { opts: x._base.opts.slice() });
    if (r && r.campos) Object.assign(x, r.campos, r.campos.opts ? { opts: r.campos.opts.slice() } : {});
    x.rev = r || null;
    if (!(r && r.st === "recusada")) QS.push(x);
  });
}
const isPend = x => x.revisar && (!x.rev || x.rev.st === "pendente");

// ---------- Leitura do banco (todos os usuários) ----------
async function revPull() {
  let d = null;
  try {
    const r = await fetch(REV_API + "?ref=" + REV_REPO.branch + "&t=" + Date.now(), { headers: { Accept: "application/vnd.github.raw+json" }, cache: "no-store" });
    if (r.ok) d = await r.json();
  } catch (e) {}
  if (!d) { try { const r = await fetch(REV_RAW + "?t=" + Date.now(), { cache: "no-store" }); if (r.ok) d = await r.json(); } catch (e) {} }
  if (!d || typeof d.revisoes !== "object") return false;
  REV = d; lsSet("gcm_rev_cache", REV);
  // descarta da fila o que o banco já tem igual
  Object.keys(REV_PEND).forEach(k => { const a = REV.revisoes[k]; if (a && a.data === REV_PEND[k].data) delete REV_PEND[k]; });
  lsSet("gcm_rev_pend", REV_PEND);
  applyRev();
  if (user && !cur && ["home", "adm", "trail", "review"].includes(view)) render();
  return true;
}

// ---------- Gravação no banco (só admin com token) ----------
const b64e = s => btoa(unescape(encodeURIComponent(s)));
const b64d = s => decodeURIComponent(escape(atob(s.replace(/\n/g, ""))));
async function revPush() {
  const tok = revToken(), n = Object.keys(REV_PEND).length;
  if (!n) { revSync.st = "Tudo enviado ✓"; return true; }
  if (!tok) { revSync.st = `${n} revisão(ões) guardada(s) só neste aparelho. Configure o token na aba Configurar para gravar no banco.`; return false; }
  if (revSync.busy) return false;
  revSync.busy = true; revSync.st = "Enviando...";
  const H = { Authorization: "Bearer " + tok, Accept: "application/vnd.github+json" };
  try {
    for (let tent = 0; tent < 2; tent++) {
      const g = await fetch(REV_API + "?ref=" + REV_REPO.branch + "&t=" + Date.now(), { headers: H, cache: "no-store" });
      if (!g.ok) throw new Error("leitura " + g.status);
      const cur0 = await g.json();
      const remoto = JSON.parse(b64d(cur0.content));
      const pend = Object.assign({}, REV_PEND);
      remoto.revisoes = Object.assign(remoto.revisoes || {}, pend);
      remoto.atualizado = new Date().toISOString();
      const k = Object.keys(pend).length;
      const p = await fetch(REV_API, { method: "PUT", headers: Object.assign({ "Content-Type": "application/json" }, H), body: JSON.stringify({
        message: `Revisão de ${k} questão(ões) pelo perfil ${user}`, branch: REV_REPO.branch, sha: cur0.sha,
        content: b64e(JSON.stringify(remoto, null, 1)) }) });
      if (p.status === 409 || p.status === 422) continue;   // alguém gravou ao mesmo tempo: lê de novo e tenta outra vez
      if (!p.ok) throw new Error("gravação " + p.status);
      REV = remoto; lsSet("gcm_rev_cache", REV);
      Object.keys(pend).forEach(k2 => { if (REV_PEND[k2] && REV_PEND[k2].data === pend[k2].data) delete REV_PEND[k2]; });
      lsSet("gcm_rev_pend", REV_PEND);
      revSync.st = "Gravado no banco ✓ " + dtBR(remoto.atualizado);
      return true;
    }
    throw new Error("conflito repetido");
  } catch (e) {
    const m = String(e.message || e);
    revSync.st = /401|403/.test(m) ? "Token recusado pelo GitHub (" + m + "). Confira o token na aba Configurar." : "Não deu para gravar agora (" + m + "). A revisão continua guardada neste aparelho.";
    return false;
  } finally { revSync.busy = false; if (view === "adm" || view === "admq") render(); }
}

// ---------- Registro de uma revisão ----------
function revSave(x, st, campos, edicao, motivo) {
  const prev = revOf(x);
  const r = { uid: x.uid, s: x.s, t: x.t, inicio: x._base.text.slice(0, 140), st, data: new Date().toISOString(), perfil: user, edicao };
  if (campos && Object.keys(campos).length) r.campos = campos;
  if (motivo) r.motivo = motivo;
  r.hist = prev ? (prev.hist || []).concat([{ st: prev.st, data: prev.data, perfil: prev.perfil, edicao: prev.edicao }]) : [];
  REV_PEND[x.uid] = r; lsSet("gcm_rev_pend", REV_PEND);
  applyRev();
  revPush();
}
function revLine(r) {
  if (!r) return "pendente de revisão";
  if (r.st === "pendente") return `restaurada para revisão em ${dtBR(r.data)} pelo perfil ${r.perfil}`;
  return `revisada em ${dtBR(r.data)} pelo perfil ${r.perfil}: ${r.edicao}`;
}
function origemTxt(x) {
  if (!x.revisar) return x.src ? x.src : "Questão do banco (não elaborada pelo Claude)";
  const aula = (x.ec || []).find(c => c && /vale-concursos/.test(c[1]));
  return `Elaborada pelo Claude no lote ${x.lote || "?"} (${x.arq || "?"})` + (aula ? `, a partir da aula "${aula[0].replace(/^Vale: /, "")}" do Vale Concursos` : "") + (x.base ? `. Base: ${x.base}` : "");
}

// ---------- Telas ----------
function admCounts() {
  const elab = QS_ALL.filter(x => x.revisar);
  const c = { tot: elab.length, pend: 0, apr: 0, edi: 0, rec: 0, outras: 0 };
  elab.forEach(x => { const r = x.rev; if (!r || r.st === "pendente") c.pend++; else if (r.st === "aprovada") c.apr++; else if (r.st === "editada") c.edi++; else if (r.st === "recusada") c.rec++; });
  c.outras = QS_ALL.filter(x => !x.revisar && x.rev && x.rev.st !== "pendente").length;
  return c;
}
function admHomeCard() {
  if (!isAdmin()) return "";
  const c = admCounts();
  return `<div class="card"><b>🛠 Área do admin</b><p class="muted" style="margin:6px 0 0">${c.pend} de ${c.tot} questões elaboradas pelo Claude aguardam revisão.</p><button class="btn acc" onclick="go('adm')">Questões a revisar (${c.pend})</button></div>`;
}
function vAdm() {
  if (!isAdmin()) return go("home");
  const c = admCounts(), np = Object.keys(REV_PEND).length;
  const tabs = [["pend", `Pendentes (${c.pend})`], ["feitas", `Revisadas (${c.apr + c.edi + c.outras})`], ["morto", `Arquivo morto (${QS_ALL.filter(x => x.rev && x.rev.st === "recusada").length})`], ["cfg", "Configurar"]];
  let h = `<div class="card"><h3 style="margin:0 0 6px">Questões a revisar</h3>
    <div class="row" style="flex-wrap:wrap;gap:8px">${[[c.pend,"pendentes"],[c.apr,"aprovadas"],[c.edi,"editadas"],[c.rec,"recusadas"]].map(([n,l])=>`<div class="stat" style="flex:1 1 40%"><b>${n}</b>${l}</div>`).join("")}</div>
    <div class="bar"><i style="width:${c.tot ? (c.tot - c.pend) / c.tot * 100 : 0}%"></i></div>
    <p class="muted" style="margin:8px 0 0">${c.tot - c.pend} de ${c.tot} revisadas. ${np ? `<b>${np} ainda não enviada(s) ao banco.</b> ` : ""}${esc(revSync.st)}</p>
    ${np && revToken() ? `<button class="btn sec" onclick="revPush()">Enviar agora</button>` : ""}
    <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:10px">${tabs.map(([k, n]) => `<button class="btn ${admTab === k ? "" : "sec"}" style="flex:1 1 45%;margin-top:0;padding:10px;font-size:14px" onclick="admTab='${k}';render()">${n}</button>`).join("")}</div></div>`;
  if (admTab === "cfg") h += admCfg();
  else {
    let list;
    if (admTab === "pend") list = QS_ALL.filter(isPend);
    else if (admTab === "feitas") list = QS_ALL.filter(x => x.rev && ["aprovada", "editada"].includes(x.rev.st)).sort((a, b) => b.rev.data.localeCompare(a.rev.data));
    else list = QS_ALL.filter(x => x.rev && x.rev.st === "recusada").sort((a, b) => b.rev.data.localeCompare(a.rev.data));
    if (!list.length) h += `<div class="card"><p class="muted" style="margin:0">${admTab === "pend" ? "Nenhuma questão pendente. 🎉" : "Nada aqui ainda."}</p></div>`;
    else {
      if (admTab === "pend") h += `<button class="btn acc" onclick="admOpen('${list[0].uid}')">Revisar a próxima</button>`;
      h += `<div class="card">` + list.map(x => `<div class="mod" onclick="admOpen('${x.uid}')"><div><div class="t">${esc(x.text.slice(0, 110))}${x.text.length > 110 ? "..." : ""}</div>
        <div class="muted">${SUBJ[x.s].n} · ${esc(x.t)}${x.criada ? " · criada em " + esc(x.criada) : ""}</div>
        ${x.rev && x.rev.st !== "pendente" ? `<div class="muted">${esc(revLine(x.rev))}</div>` : ""}</div><div class="pill">›</div></div>`).join("") + `</div>`;
    }
  }
  $("app").innerHTML = h;
}
function admCfg() {
  const t = revToken();
  return `<div class="card"><h3 style="margin-top:0">Gravar no banco</h3>
  <p class="muted">As revisões ficam no arquivo revisoes.json do repositório (ramo dados) e valem para todos os aparelhos. Para gravar, este aparelho precisa de um token do GitHub da conta dona do repositório.</p>
  <p class="muted">Como criar: GitHub, Settings, Developer settings, Personal access tokens, Fine-grained tokens, Generate new token. Em Repository access escolha só guilnunes/trilhagcm; em Permissions, Contents: Read and write. Copie o token e cole abaixo.</p>
  <label>Token do GitHub</label><input id="tok" type="password" autocomplete="off" placeholder="${t ? "token salvo neste aparelho" : "github_pat_..."}">
  <button class="btn" onclick="admTok()">Salvar token e testar</button>
  ${t ? `<button class="btn sec" onclick="twoTap(this,()=>{localStorage.removeItem('gcm_rev_token');revSync.st='Token removido deste aparelho.';render()})">Remover token deste aparelho</button>` : ""}
  <p class="muted">O token fica só neste aparelho e não vai para o código do app. Não use o perfil admin em aparelho de outra pessoa.</p></div>
  <div class="card"><h3 style="margin-top:0">Cópia de segurança</h3>
  <button class="btn sec" onclick="revPull().then(ok=>{revSync.st=ok?'Banco relido ✓':'Não consegui ler o banco agora.';render()})">Reler o banco agora</button>
  <button class="btn sec" onclick="admExport()">Baixar revisões (.json)</button>
  <div id="io" class="muted"></div></div>`;
}
async function admTok() {
  const v = $("tok").value.trim(); if (!v) return;
  try { localStorage.setItem("gcm_rev_token", v); } catch (e) {}
  revSync.st = "Testando o token...";
  try {
    const r = await fetch(`https://api.github.com/repos/${REV_REPO.owner}/${REV_REPO.repo}`, { headers: { Authorization: "Bearer " + v, Accept: "application/vnd.github+json" } });
    const d = r.ok ? await r.json() : null;
    revSync.st = d && d.permissions && d.permissions.push ? "Token salvo e com permissão de escrita ✓" : "O GitHub não confirmou permissão de escrita com esse token (" + r.status + ").";
  } catch (e) { revSync.st = "Token salvo, mas não deu para testar sem internet."; }
  await revPush(); render();
}
async function admExport() {
  const txt = JSON.stringify({ versao: 1, exportado: new Date().toISOString(), revisoes: revAll() }, null, 1), name = "revisoes-gcm.json";
  try { if (window.claude && window.claude.use) { const d = await window.claude.use("downloads"); if (d) { await d.save({ filename: name, data: txt }); $("io").textContent = "Arquivo salvo ✓"; return; } } } catch (e) {}
  try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "application/json" })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { $("io").textContent = "Não consegui baixar."; }
}
let admCur = null, admEdit = false;
function admOpen(uid, edit) { admCur = uid; admEdit = !!edit; view = "admq"; render(); window.scrollTo(0, 0); }
function vAdmQ() {
  const x = QS_ALL.find(q => q.uid === admCur); if (!isAdmin() || !x) return go("adm");
  const r = x.rev;
  let h = `<div class="card"><div class="qmeta"><span class="tag">${SUBJ[x.s].n}</span> ${esc(x.t)}</div>
    <p class="muted" style="margin:4px 0"><b>Origem:</b> ${esc(origemTxt(x))}</p>
    ${x.criada ? `<p class="muted" style="margin:4px 0"><b>Criada em:</b> ${esc(x.criada)}</p>` : ""}
    <p class="muted" style="margin:4px 0"><b>Situação:</b> ${esc(revLine(r))}${r && r.motivo ? " · motivo: " + esc(r.motivo) : ""}</p>
    ${r && r.hist && r.hist.length ? `<details><summary class="muted">Histórico (${r.hist.length})</summary>${r.hist.map(o => `<div class="muted">${esc(revLine(o))}</div>`).join("")}</details>` : ""}
    ${x.links && x.links.length ? `<p class="muted" style="margin:4px 0"><b>Conferir em:</b> ${x.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join(" · ")}</p>` : ""}</div>`;
  if (!admEdit) {
    h += `<div class="card"><div class="qtext">${esc(x.text)}</div>
      ${x.opts.map((o, i) => `<div class="opt ${i === x.a ? "right" : ""}"><span class="l">${"ABCD"[i]})</span><span>${esc(o)}</span></div>`).join("")}
      <div class="fb"><h4>Comentário</h4><div>${esc(x.exp)}</div><h4>Pegadinha</h4><div class="trap">${esc(x.trap)}</div></div></div>
      <div class="card">
      ${r && r.st === "recusada" ? `<button class="btn" onclick="admRestore()">Tirar do arquivo morto (volta para pendentes)</button>` : `
      <button class="btn acc" onclick="admApprove()">✓ Aprovar como está</button>
      <button class="btn" onclick="admOpen('${x.uid}',true)">✎ Ajustar a questão</button>
      <label>Motivo da recusa (opcional)</label><input id="mot" placeholder="Ex.: gabarito discutível, assunto fora do edital">
      <button class="btn sec" style="color:var(--bad)" onclick="twoTap(this,admReject)">✗ Recusar (vai para o arquivo morto)</button>`}
      ${r && r.st !== "pendente" && r.st !== "recusada" ? `<button class="btn sec" onclick="admRestore()">Voltar para pendentes</button>` : ""}
      <button class="btn sec" onclick="admNext()">${isPend(x) ? "Pular" : "Voltar à lista"}</button></div>`;
  } else {
    h += `<div class="card"><label>Enunciado</label><textarea id="e_text" style="font-size:15px">${esc(x.text)}</textarea>
      ${x.opts.map((o, i) => `<label>Alternativa ${"ABCD"[i]}</label><textarea id="e_o${i}" style="min-height:60px;font-size:15px">${esc(o)}</textarea>`).join("")}
      <label>Gabarito</label><select id="e_a" style="width:100%;padding:12px;font-size:16px;border-radius:10px">${[0, 1, 2, 3].map(i => `<option value="${i}" ${i === x.a ? "selected" : ""}>${"ABCD"[i]}</option>`).join("")}</select>
      <label>Comentário</label><textarea id="e_exp" style="font-size:15px">${esc(x.exp)}</textarea>
      <label>Pegadinha</label><textarea id="e_trap" style="min-height:60px;font-size:15px">${esc(x.trap)}</textarea>
      <label>Observação da revisão (opcional)</label><input id="e_obs" placeholder="Ex.: corrigida a pena conforme Lei 15.384/2026">
      <button class="btn acc" onclick="admSaveEdit()">Salvar ajuste</button>
      <button class="btn sec" onclick="admOpen('${x.uid}')">Cancelar</button></div>`;
  }
  $("app").innerHTML = h;
}
const admX = () => QS_ALL.find(q => q.uid === admCur);
function admNext() {
  const x = admX(), lst = QS_ALL.filter(isPend);
  if (x && !isPend(x) && x.rev && x.rev.st !== "pendente" && admTab === "pend" && lst.length) return admOpen(lst[0].uid);
  if (isPend(x) && lst.length > 1) { const i = lst.indexOf(x); return admOpen(lst[(i + 1) % lst.length].uid); }
  go("adm");
}
function admAfter() { const lst = QS_ALL.filter(isPend); if (admTab === "pend" && lst.length) admOpen(lst[0].uid); else go("adm"); }
function admApprove() { const x = admX(); revSave(x, "aprovada", x.rev && x.rev.campos, "aprovada sem alterações"); admAfter(); }
function admReject() { const x = admX(), m = ($("mot") && $("mot").value.trim()) || ""; revSave(x, "recusada", x.rev && x.rev.campos, "recusada" + (m ? " (" + m + ")" : "") + ", enviada ao arquivo morto", m); admAfter(); }
function admRestore() { const x = admX(); revSave(x, "pendente", x.rev && x.rev.campos, "devolvida para revisão"); admOpen(x.uid); }
function admSaveEdit() {
  const x = admX(), b = x._base;
  const novo = { text: $("e_text").value.trim(), opts: [0, 1, 2, 3].map(i => $("e_o" + i).value.trim()), a: +$("e_a").value, exp: $("e_exp").value.trim(), trap: $("e_trap").value.trim() };
  if (!novo.text || novo.opts.some(o => !o)) { alert("Enunciado e as 4 alternativas não podem ficar vazios."); return; }
  const mud = [];
  if (novo.text !== x.text) mud.push("enunciado");
  novo.opts.forEach((o, i) => { if (o !== x.opts[i]) mud.push("alternativa " + "ABCD"[i]); });
  if (novo.a !== x.a) mud.push(`gabarito ${"ABCD"[x.a]} para ${"ABCD"[novo.a]}`);
  if (novo.exp !== x.exp) mud.push("comentário");
  if (novo.trap !== x.trap) mud.push("pegadinha");
  const obs = $("e_obs").value.trim();
  if (!mud.length) { admApprove(); return; }
  const campos = {};   // guarda só o que difere do texto original do lote
  ["text", "a", "exp", "trap"].forEach(k => { if (novo[k] !== b[k]) campos[k] = novo[k]; });
  if (novo.opts.some((o, i) => o !== b.opts[i])) campos.opts = novo.opts;
  revSave(x, "editada", campos, "editada (" + mud.join(", ") + ")" + (obs ? ": " + obs : ""));
  admAfter();
}
// Botão na correção de qualquer questão (o admin também pode revisar questões que não foram elaboradas pelo Claude)
function admFbBtn(x) { return isAdmin() ? `<button class="btn sec" onclick="admTab='${isPend(x) ? "pend" : "feitas"}';admOpen('${x.uid}')">🛠 Revisar ou ajustar esta questão</button>` : ""; }
