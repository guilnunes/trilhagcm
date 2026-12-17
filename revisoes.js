// ---------- Banco de revisões (compartilhado pelo app do estudante e pelo painel /admin) ----------
// O app do estudante só LÊ e aplica as revisões. O painel administrativo (admin/index.html) lê e grava.
// Banco de revisões: arquivo revisoes.json no ramo "dados" do repositório (fora do ramo main protegido).
// Todos os usuários LEEM esse arquivo ao abrir o app (sem senha, o repositório é público).
// Só quem tem um token do GitHub com permissão de escrita no repositório GRAVA nele (o admin configura o token no próprio aparelho).
// Enquanto não há token ou internet, as revisões ficam na fila deste aparelho e são enviadas depois.
const USERS = { guarda: "sjdr2026", brenda: "foco@gcm26", admin: "revisa@gcm26" };   // login simples (não é segurança real; gravar no banco exige token do GitHub)
const ADMINS = new Set(["admin"]);
const REV_REPO = { owner: "guilnunes", repo: "trilhagcm", branch: "dados", path: "revisoes.json" };
const REV_API = `https://api.github.com/repos/${REV_REPO.owner}/${REV_REPO.repo}/contents/${REV_REPO.path}`;
const REV_RAW = `https://raw.githubusercontent.com/${REV_REPO.owner}/${REV_REPO.repo}/${REV_REPO.branch}/${REV_REPO.path}`;
const QS_ALL = [];          // todas as questões, inclusive as do arquivo morto
let REV = { versao: 1, atualizado: null, revisoes: {} };   // cópia do banco (última leitura)
let REV_PEND = {};          // revisões feitas neste aparelho ainda não enviadas
let revSync = { st: "", busy: false };
let onRevChange = null;     // cada tela define o que fazer quando o banco muda
let revOcultar = false;     // o app do estudante liga: questões marcadas com OCULTAR(...) ficam fora do estudo enquanto a revisão estiver pendente (o painel /admin vê todas)

const isAdmin = () => typeof user !== "undefined" && ADMINS.has(user);
function hashTxt(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const revToken = () => { try { return localStorage.getItem("gcm_rev_token") || ""; } catch (e) { return ""; } };
const dtBR = iso => { try { return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }); } catch (e) { return iso; } };

// Chamado pelo app logo depois de numerar as questões (os ids de progresso não mudam quando uma questão vai para o arquivo morto).
function revInit() {
  QS.forEach(x => {
    x.uid = hashTxt(x.s + "|" + x.text + "|" + x.opts.join("|"));   // id estável da questão no banco de revisões
    x._base = { text: x.text, opts: x.opts.slice(), a: x.a, exp: x.exp, trap: x.trap, t: x.t, f: x.f };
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
    if (r && r.st === "recusada") return;
    if (revOcultar && isOculta(x)) return;
    QS.push(x);
  });
}
const isPend = x => x.revisar && (!x.rev || x.rev.st === "pendente");
const isOculta = x => !!x.ocultar && isPend(x);   // marcada para revisão e ainda não aprovada nem editada pelo admin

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
  if (onRevChange) onRevChange();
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
  } finally { revSync.busy = false; if (onRevChange) onRevChange(); }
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
  if (onRevChange) onRevChange();
  return revPush();
}
function revLine(r) {
  if (!r) return "pendente de revisão";
  if (r.st === "pendente") return `restaurada para revisão em ${dtBR(r.data)} pelo perfil ${r.perfil}`;
  return `revisada em ${dtBR(r.data)} pelo perfil ${r.perfil}: ${r.edicao}`;
}
function origemTxt(x) {
  if (!x.revisar) return x.src ? x.src : "Questão do banco (não elaborada pelo Claude)";
  const aula = (x.ec || []).find(c => c && /vale-concursos/.test(c[1]));
  return `Elaborada pelo Claude no lote ${x.lote || "?"} (${x.arq || "?"})` + (aula ? `, a partir da aula "${aula[0].replace(/^Vale: /, "")}" do Vale Concursos` : "") + (x.base ? `. Base: ${x.base}` : "") +
    (isOculta(x) ? `. OCULTA DO ESTUDANTE até ser aprovada ou editada: ${x.ocultar}` : "");
}

// Estatísticas da revisão (usadas pelo painel)
function revCounts() {
  const elab = QS_ALL.filter(x => x.revisar);
  const c = { tot: elab.length, pend: 0, apr: 0, edi: 0, rec: 0 };
  elab.forEach(x => { const r = x.rev; if (!r || r.st === "pendente") c.pend++; else if (r.st === "aprovada") c.apr++; else if (r.st === "editada") c.edi++; else if (r.st === "recusada") c.rec++; });
  c.morto = QS_ALL.filter(x => x.rev && x.rev.st === "recusada").length;
  c.outras = QS_ALL.filter(x => !x.revisar && x.rev && x.rev.st !== "pendente").length;
  return c;
}
// No app do estudante, o admin ganha só um atalho na correção para abrir a questão no painel /admin.
function admFbBtn(x) { return isAdmin() ? `<a class="btn sec" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box" href="admin/#q=${x.uid}" target="_blank" rel="noopener">🛠 Abrir esta questão no painel admin</a>` : ""; }
